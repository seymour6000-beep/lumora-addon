'use strict';
/* Talks to Home Assistant's REST API (https://developers.home-assistant.io/docs/api/rest/).
   Any light Home Assistant can see (Lepro, Hue, LIFX, Govee, ...) shows up in Harbour through this. */

const LIGHT_ID = /^light\.[a-z0-9_]{1,100}$/;
const CAMERA_ID = /^camera\.[a-z0-9_]{1,100}$/;
const OTHER_ID = /^(switch|binary_sensor|climate|lock)\.[a-z0-9_]{1,100}$/;
const SENSOR_CLASSES = { motion: 'Motion', occupancy: 'Occupancy', presence: 'Presence', door: 'Door', window: 'Window', garage_door: 'Garage door', opening: 'Opening', smoke: 'Smoke', moisture: 'Water leak', gas: 'Gas', carbon_monoxide: 'Carbon monoxide', vibration: 'Vibration', tamper: 'Tamper', safety: 'Safety', sound: 'Sound' };
const NOTIFY_ID = /^notify\.[a-z0-9_]{1,100}$/;

function create({ url, token, fetchImpl = globalThis.fetch, timeoutMs = 8000, probes = () => ({}) }) {
  if (!url || !token) throw new Error('HA_URL and HA_TOKEN are both required');
  const base = String(url).replace(/\/+$/, '');

  async function req(path, opts = {}) {
    let res;
    try {
      res = await fetchImpl(base + path, {
        ...opts,
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', ...(opts.headers || {}) },
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch (e) {
      throw Object.assign(new Error('Could not reach Home Assistant'), { status: 502, cause: e });
    }
    if (res.status === 401 || res.status === 403) throw Object.assign(new Error('Home Assistant rejected the access token'), { status: 502 });
    if (!res.ok) throw Object.assign(new Error('Home Assistant returned ' + res.status), { status: 502 });
    if (res.status === 204) return null;
    return res.json();
  }

  const kelvinToHex = (k) => {
    const t = Math.max(1000, Math.min(40000, k)) / 100; let r, g, b;
    r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
    g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
    return hex([r, g, b]);
  };
  const hex = (rgb) => '#' + rgb.map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0')).join('');

  const lastCol = new Map();
  const colourOf = (a) => (a.color_mode === 'color_temp' && a.color_temp_kelvin ? { temp: a.color_temp_kelvin } : Array.isArray(a.rgb_color) && a.rgb_color.length === 3 ? { color: hex(a.rgb_color) } : a.color_temp_kelvin ? { temp: a.color_temp_kelvin } : null);
  function mapLight(s) {
    const a = s.attributes || {};
    if (s.state === 'on') { const c = colourOf(a); if (c) lastCol.set(s.entity_id, c); }
    const online = s.state !== 'unavailable' && s.state !== 'unknown';
    const on = s.state === 'on';
    const out = {
      id: s.entity_id,
      name: (String(a.friendly_name || s.entity_id).replace(/[<>&"']/g, '').replace(/\s+bulb\s*$/i, '').trim() || s.entity_id).slice(0, 30),
      room: 'Home',
      on,
      online,
      bri: a.brightness != null ? Math.max(1, Math.min(100, Math.round((a.brightness / 255) * 100))) : 100,
      /* no colour reported (a bulb switching mode, or a white-only bulb): say so, and the app keeps what it had */
      color: Array.isArray(a.rgb_color) && a.rgb_color.length === 3 ? hex(a.rgb_color) : a.color_temp_kelvin ? kelvinToHex(a.color_temp_kelvin) : null,
    };
    if (a.color_temp_kelvin) out.temp = a.color_temp_kelvin;
    return out;
  }

  async function allLights() {
    const states = await req('/api/states');
    if (!Array.isArray(states)) throw Object.assign(new Error('Unexpected reply from Home Assistant'), { status: 502 });
    const by = new Map(states.filter((s) => s && s.entity_id).map((s) => [s.entity_id, s]));
    let pm = {}; try { pm = probes() || {}; } catch (e) { pm = {}; }
    return states.filter((s) => s && LIGHT_ID.test(String(s.entity_id))).map((s) => {
      const l = mapLight(s);
      /* some bulbs never report "unavailable" when unplugged: a connectivity sensor (such as Home Assistant's Ping) can say it for them */
      const sensor = pm[l.id] && by.get(pm[l.id]);
      if (sensor && l.online && (sensor.state === 'off' || sensor.state === 'unavailable' || sensor.state === 'unknown')) l.online = false;
      const rp = ramps.get(l.id);
      if (rp) { l.on = rp.on; if (rp.on) l.bri = rp.bri; }
      return l;
    });
  }

  const cleanName = (s, id) => (String(((s.attributes || {}).friendly_name) || id).replace(/[<>&"']/g, '').trim() || id).slice(0, 40);
  let unit = null;
  async function tempUnit() {
    if (unit) return unit;
    try { const c = await req('/api/config'); unit = (c && c.unit_system && /F/i.test(c.unit_system.temperature)) ? '°F' : '°C'; } catch (e) { unit = '°C'; }
    return unit;
  }
  const numOrNull = (v) => (typeof v === 'number' && isFinite(v) ? v : null);
  /* plugs, door/motion sensors, thermostats and locks */
  function mapOther(s, u) {
    const a = s.attributes || {}, dom = String(s.entity_id).split('.')[0];
    const online = s.state !== 'unavailable' && s.state !== 'unknown';
    const o = { id: s.entity_id, name: cleanName(s, s.entity_id), online };
    if (dom === 'switch') { o.kind = 'plug'; o.on = s.state === 'on'; }
    else if (dom === 'binary_sensor') { o.kind = 'sensor'; o.cls = String(a.device_class || ''); o.label = SENSOR_CLASSES[o.cls] || 'Sensor'; o.active = s.state === 'on'; }
    else if (dom === 'lock') { o.kind = 'lock'; o.locked = s.state === 'locked'; o.state = String(s.state); }
    else if (dom === 'climate') {
      o.kind = 'thermostat'; o.temp = numOrNull(a.current_temperature); o.target = numOrNull(a.temperature); o.mode = String(s.state);
      o.action = a.hvac_action ? String(a.hvac_action) : ''; o.modes = Array.isArray(a.hvac_modes) ? a.hvac_modes.map(String).slice(0, 8) : [];
      o.min = numOrNull(a.min_temp) ?? 7; o.max = numOrNull(a.max_temp) ?? 35; o.step = numOrNull(a.target_temp_step) || (u === '°F' ? 1 : 0.5); o.unit = u;
    }
    o.changed = Date.parse(s.last_changed) || 0;
    return o;
  }
  const wantOther = (s) => {
    if (!s || !OTHER_ID.test(String(s.entity_id))) return false;
    if (String(s.entity_id).startsWith('binary_sensor.')) return Object.prototype.hasOwnProperty.call(SENSOR_CLASSES, String((s.attributes || {}).device_class || ''));
    return true;
  };

  /* the plain commands */
  async function direct(id, patch) {
    if (patch.on === false) {
      await req('/api/services/light/turn_off', { method: 'POST', body: JSON.stringify(Object.assign({ entity_id: id }, patch.fade > 0 ? { transition: Math.min(30, patch.fade) } : {})) });
      return;
    }
    const data = { entity_id: id };
    if (patch.fade > 0) data.transition = Math.min(30, patch.fade);
    if (patch.bri != null) data.brightness_pct = Math.max(1, Math.min(100, Math.round(patch.bri)));
    if (patch.temp != null) data.color_temp_kelvin = Math.max(1500, Math.min(9000, Math.round(patch.temp)));
    else if (typeof patch.color === 'string' && /^#[0-9a-f]{6}$/i.test(patch.color)) {
      const n = parseInt(patch.color.slice(1), 16);
      data.rgb_color = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    await req('/api/services/light/turn_on', { method: 'POST', body: JSON.stringify(data) });
  }

  /* software fade, for bulbs whose Home Assistant integration cannot fade: step the brightness up or down */
  const lastBri = new Map(), ramps = new Map();
  /* A light that was faded off can be left remembering a very low level. If something else (Alexa, a wall switch) turns it back on at that low level, put it back where it was. */
  const faded = new Map();
  const pctOf = (st) => { const b = st && st.attributes && st.attributes.brightness; return b != null ? Math.max(1, Math.round((b / 255) * 100)) : null; };
  let guarding = false;
  async function guardTick() {
    if (guarding || !faded.size) return;
    guarding = true;
    try {
      const states = await req('/api/states');
      if (!Array.isArray(states)) return;
      for (const st of states) {
        const f = st && faded.get(st.entity_id);
        if (!f) continue;
        if (Date.now() - f.at > 86400000) { faded.delete(st.entity_id); continue; }
        if (st.state !== 'on' || ramps.has(st.entity_id)) continue;
        const cur = pctOf(st);
        faded.delete(st.entity_id);
        if (cur != null && cur <= 10 && f.bri >= cur + 15) {
          const c = lastCol.get(st.entity_id) || {};
          try { await direct(st.entity_id, Object.assign({ on: true, bri: f.bri, fade: 1 }, c)); } catch (e) { /* try again next time it is switched on */ }
        }
      }
    } catch (e) { /* Home Assistant is busy: next tick */ }
    finally { guarding = false; }
  }
  const guardTimer = setInterval(guardTick, 1500); if (guardTimer.unref) guardTimer.unref();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  async function softFade(id, patch, st) {
    const a = (st && st.attributes) || {}, isOn = !!st && st.state === 'on';
    const cur = a.brightness != null ? Math.max(1, Math.round((a.brightness / 255) * 100)) : 100;
    if (patch.on === true && isOn && patch.bri == null) return direct(id, Object.assign({}, patch, { fade: 0 }));
    const secs = Math.min(30, patch.fade);
    const token = {}; ramps.set(id, Object.assign(token, { on: patch.on }));
    let from, to;
    if (patch.on === false) {
      if (!isOn) { ramps.delete(id); return direct(id, { on: false }); }
      if (cur > 3) lastBri.set(id, cur);
      token.bri = lastBri.get(id) || cur; from = cur; to = 0;
    } else {
      const target = Math.max(1, Math.min(100, Math.round(patch.bri != null ? patch.bri : (isOn ? cur : (lastBri.get(id) || 100)))));
      lastBri.set(id, target); token.bri = target; from = isOn ? cur : 1; to = target;
    }
    if (isOn) { const c0 = colourOf(a); if (c0) lastCol.set(id, c0); }
    /* some bulbs drop back to white (or forget their colour) when told only a brightness: send the colour with every step */
    const colour = {};
    if (patch.temp != null) colour.temp = patch.temp; else if (patch.color) colour.color = patch.color; else if (lastCol.get(id)) Object.assign(colour, lastCol.get(id));
    /* the eye sees brightness on a curve (gamma 2.2); send as fast as the bulb answers, with a short pause between sends */
    const G = 2.2, level = (t) => { const v = (1 - t) * Math.pow(from, 1 / G) + t * Math.pow(to, 1 / G); return Math.pow(v, G); };
    const run = async () => {
      try {
        const t0 = Date.now(); let last = -1, first = true;
        for (;;) {
          if (ramps.get(id) !== token) return;
          const t = Math.min(1, (Date.now() - t0) / (secs * 1000));
          const pct = Math.round(level(t));
          if (t >= 1) break;
          if (pct !== last && pct >= 1) { await direct(id, Object.assign({ on: true, bri: pct, fade: 0.3 }, colour)); first = false; last = pct; }
          await sleep(70);
        }
        if (ramps.get(id) !== token) return;
        if (patch.on === false) { await direct(id, { on: false }); const lv = lastBri.get(id); if (lv && lv > 10) faded.set(id, { bri: lv, at: Date.now() }); }
        else await direct(id, { on: true, bri: to });
      } catch (e) { /* the next command wins */ }
      finally { if (ramps.get(id) === token) ramps.delete(id); }
    };
    run();
  }

  return {
    name: 'homeassistant',
    forgetFaded(id) { faded.delete(id); },
    /* 11.1: your car, from the FordConnect Query or FordPass integration. Read only. The car's number (VIN) and where it is are never passed on. */
    async vehicles() {
      const states = await req('/api/states');
      if (!Array.isArray(states)) throw Object.assign(new Error('Unexpected reply from Home Assistant'), { status: 502 });
      const cars = new Map();
      for (const s of states) {
        const m = s && /^(?:sensor|lock)\.((?:fcq|fordpass)_[a-z0-9]{8,20})_([a-z0-9]+)$/.exec(String(s.entity_id));
        if (!m) continue;
        if (!cars.has(m[1])) cars.set(m[1], {});
        const c = cars.get(m[1]);
        /* the lock itself wins over a sensor with the same name */
        if (!c[m[2]] || String(s.entity_id).startsWith('lock.')) c[m[2]] = s;
      }
      const know = (s) => (s && !['unavailable', 'unknown', 'unsupported', 'none', ''].includes(String(s.state).toLowerCase()) ? s : null);
      const num = (s) => { const v = know(s) ? Number(s.state) : NaN; return Number.isFinite(v) ? v : null; };
      const unitOf = (s) => (s && s.attributes ? String(s.attributes.unit_of_measurement || '').slice(0, 6) : '');
      const open = (s) => { const v = know(s) ? String(s.state).toLowerCase() : ''; return v === 'open' ? true : v === 'closed' ? false : null; };
      return [...cars.values()].filter((c) => c.fuel || c.fuelrange || c.odometer || c.soc).slice(0, 4).map((c, i) => {
        const any = c.fuel || c.fuelrange || c.odometer || c.soc, tires = {}, ta = (know(c.tirepressure) || {}).attributes || {};
        for (const [k, name] of [['frontLeft', 'Front left'], ['frontRight', 'Front right'], ['rearLeft', 'Rear left'], ['rearRight', 'Rear right']]) {
          if (typeof ta[k] === 'string' || typeof ta[k] === 'number') tires[k] = { name, pressure: String(ta[k]).slice(0, 16), low: /low|alert|warn|critical|fault/i.test(String(ta[k + '_state'] || '')) };
        }
        const lk = know(c.doorlock) ? String(c.doorlock.state).toLowerCase() : '', at = know(c.lastrefresh) ? Date.parse(c.lastrefresh.state) : NaN;
        return {
          id: 'car' + (i + 1),
          name: String((any.attributes || {}).friendly_name || '').replace(/[<>&"']/g, '').replace(/\s*(fuel range|fuel|odometer|state of charge)\s*$/i, '').replace(/^(19|20)\d\d\s+/, '').replace(/^ford\s+/i, '').replace(/\b[A-HJ-NPR-Z0-9]{17}\b/gi, '').trim().slice(0, 30) || 'Your car',
          fuel: num(c.fuel), charge: num(c.soc), range: num(c.fuelrange), rangeUnit: unitOf(c.fuelrange), odometer: num(c.odometer), odometerUnit: unitOf(c.odometer),
          locked: lk === 'locked' ? true : lk ? false : null, doorsOpen: open(c.doorstatus), windowsOpen: open(c.windowposition), tires,
          oil: num(c.oil), battery: num(c.battery), outside: num(c.outsidetemp), outsideUnit: unitOf(c.outsidetemp), running: know(c.ignitionstatus) ? /^(on|run|start)/i.test(String(c.ignitionstatus.state)) : null,
          at: Number.isFinite(at) ? at : Date.parse(any.last_updated || any.last_changed) || 0,
        };
      });
    },
    isOtherId: (id) => OTHER_ID.test(String(id)),
    mapOther,
    async others(ids) {
      const states = await req('/api/states');
      if (!Array.isArray(states)) throw Object.assign(new Error('Unexpected reply from Home Assistant'), { status: 502 });
      const u = await tempUnit(), want = Array.isArray(ids) ? new Set(ids) : null;
      return states.filter((s) => (want ? want.has(s && s.entity_id) && OTHER_ID.test(String(s.entity_id)) : wantOther(s))).map((s) => mapOther(s, u));
    },
    async setOther(id, patch) {
      if (!OTHER_ID.test(String(id))) throw Object.assign(new Error('Not a supported device'), { status: 400 });
      const dom = String(id).split('.')[0], post = (svc, data) => req('/api/services/' + svc, { method: 'POST', body: JSON.stringify({ entity_id: id, ...data }) });
      if (dom === 'switch' && typeof patch.on === 'boolean') return post(patch.on ? 'switch/turn_on' : 'switch/turn_off', {});
      if (dom === 'lock' && typeof patch.locked === 'boolean') return post(patch.locked ? 'lock/lock' : 'lock/unlock', {});
      if (dom === 'climate') {
        if (Number.isFinite(patch.target)) return post('climate/set_temperature', { temperature: Math.max(5, Math.min(40, patch.target)) });
        if (typeof patch.mode === 'string' && /^[a-z_]{2,20}$/.test(patch.mode)) return post('climate/set_hvac_mode', { hvac_mode: patch.mode });
      }
      throw Object.assign(new Error('That device can’t do that'), { status: 400 });
    },
    /* media players (Spotify through Home Assistant's Spotify integration, speakers, TVs) */
    async mediaPlayers() {
      const states = await req('/api/states');
      if (!Array.isArray(states)) return [];
      return states.filter((s) => s && /^media_player\.[a-z0-9_]+$/.test(String(s.entity_id))).map((s) => {
        const a = s.attributes || {}; const pic = typeof a.entity_picture === 'string' && /^https:\/\//.test(a.entity_picture) ? a.entity_picture : '';
        return {
          id: s.entity_id, name: cleanName(s, s.entity_id), state: String(s.state || 'unknown'),
          spotify: /spotify/i.test(s.entity_id) || /spotify/i.test(String(a.app_name || a.source || '')),
          title: String(a.media_title || '').slice(0, 120), artist: String(a.media_artist || a.media_album_artist || '').slice(0, 120), album: String(a.media_album_name || '').slice(0, 120),
          volume: typeof a.volume_level === 'number' ? Math.round(a.volume_level * 100) : null, muted: !!a.is_volume_muted,
          source: String(a.source || '').slice(0, 60), sources: Array.isArray(a.source_list) ? a.source_list.slice(0, 40).map((x) => String(x).slice(0, 60)) : [],
          shuffle: a.shuffle === true, repeat: String(a.repeat || ''), picture: pic,
          duration: Number.isFinite(a.media_duration) ? a.media_duration : null, position: Number.isFinite(a.media_position) ? a.media_position : null,
        };
      });
    },
    async mediaCall(id, action, value) {
      if (!/^media_player\.[a-z0-9_]+$/.test(String(id))) throw Object.assign(new Error('Not a media player'), { status: 400 });
      const post = (svc, data) => req('/api/services/media_player/' + svc, { method: 'POST', body: JSON.stringify({ entity_id: id, ...data }) });
      switch (action) {
        case 'play': return post('media_play', {});
        case 'pause': return post('media_pause', {});
        case 'toggle': return post('media_play_pause', {});
        case 'next': return post('media_next_track', {});
        case 'previous': return post('media_previous_track', {});
        case 'volume': return post('volume_set', { volume_level: Math.max(0, Math.min(1, Number(value) / 100 || 0)) });
        case 'mute': return post('volume_mute', { is_volume_muted: !!value });
        case 'shuffle': return post('shuffle_set', { shuffle: !!value });
        case 'source': if (typeof value !== 'string' || !value || value.length > 60) throw Object.assign(new Error('Pick a source'), { status: 400 }); return post('select_source', { source: value });
        case 'play_media': {
          const m = String(value || '').trim(); let uri = m, type = '';
          const u = m.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|artist|show|episode)\/([A-Za-z0-9]{10,30})/);
          if (u) { type = u[1]; uri = 'spotify:' + u[1] + ':' + u[2]; } else { const q = m.match(/^spotify:(track|album|playlist|artist|show|episode):([A-Za-z0-9]{10,30})$/); if (!q) throw Object.assign(new Error('Paste a Spotify link, such as an open.spotify.com playlist link'), { status: 400 }); type = q[1]; }
          return post('play_media', { media_content_id: uri, media_content_type: type });
        }
        default: throw Object.assign(new Error('Unknown action'), { status: 400 });
      }
    },
    isLightId: (id) => LIGHT_ID.test(String(id)),
    async ping() { await req('/api/'); return true; },
    isCameraId: (id) => CAMERA_ID.test(String(id)),
    isNotifyId: (id) => NOTIFY_ID.test(String(id)),
    /* people Home Assistant tracks (phones with the companion app): who is home */
    async persons() {
      const states = await req('/api/states');
      if (!Array.isArray(states)) return [];
      return states.filter((s) => s && /^person\./.test(String(s.entity_id))).map((s) => ({ id: s.entity_id, home: s.state === 'home' }));
    },
    async cameras() {
      const states = await req('/api/states');
      if (!Array.isArray(states)) return [];
      return states.filter((s) => s && CAMERA_ID.test(String(s.entity_id)))
        .map((s) => ({ id: s.entity_id, name: String((s.attributes || {}).friendly_name || s.entity_id).replace(/[<>&"']/g, '').slice(0, 40), online: s.state !== 'unavailable' }));
    },
    async cameraImage(id) {
      if (!CAMERA_ID.test(String(id))) throw Object.assign(new Error('Not a camera'), { status: 400 });
      let res;
      try { res = await fetchImpl(base + '/api/camera_proxy/' + id, { headers: { Authorization: 'Bearer ' + token }, signal: AbortSignal.timeout(timeoutMs) }); }
      catch (e) { throw Object.assign(new Error('Could not reach Home Assistant'), { status: 502 }); }
      if (!res.ok) throw Object.assign(new Error('Home Assistant returned ' + res.status), { status: 502 });
      const type = String(res.headers.get('content-type') || '');
      if (!/^image\/(jpeg|png|gif|webp)/.test(type)) throw Object.assign(new Error('Not an image'), { status: 502 });
      if (Number(res.headers.get('content-length')) > 8 * 1024 * 1024) throw Object.assign(new Error('Picture too large'), { status: 502 });
      const body = Buffer.from(await res.arrayBuffer());
      if (body.length > 8 * 1024 * 1024) throw Object.assign(new Error('Picture too large'), { status: 502 });
      return { type: type.split(';')[0], body };
    },
    /* ask the integrations to re-read these lights now (so a bulb that dropped off is noticed sooner) */
    /* what Home Assistant itself says about each light, and which sensors could vouch for one being online */
    async diagnose() {
      const states = await req('/api/states');
      if (!Array.isArray(states)) return { lights: [], sensors: [] };
      const now = Date.now(); const age = (t) => { const v = Date.parse(t); return Number.isFinite(v) ? Math.max(0, Math.round((now - v) / 1000)) : null; };
      return {
        lights: states.filter((s) => s && LIGHT_ID.test(String(s.entity_id))).map((s) => ({ id: s.entity_id, name: String((s.attributes || {}).friendly_name || s.entity_id).replace(/[<>&"']/g, '').slice(0, 40), state: String(s.state), changedAgo: age(s.last_changed), updatedAgo: age(s.last_updated) })),
        sensors: states.filter((s) => s && /^binary_sensor\.[a-z0-9_]{1,100}$/.test(String(s.entity_id)) && ((s.attributes || {}).device_class === 'connectivity' || /ping|connect|online|wifi|reach/i.test(String(s.entity_id) + ' ' + String((s.attributes || {}).friendly_name || ''))))
          .map((s) => ({ id: s.entity_id, name: String((s.attributes || {}).friendly_name || s.entity_id).replace(/[<>&"']/g, '').slice(0, 50), state: String(s.state) })).slice(0, 100),
      };
    },
    async refresh(ids) {
      const list = (Array.isArray(ids) ? ids : []).filter((x) => LIGHT_ID.test(String(x))).slice(0, 60);
      if (list.length) await req('/api/services/homeassistant/update_entity', { method: 'POST', body: JSON.stringify({ entity_id: list }) });
    },
    async notifyServices() {
      const svc = await req('/api/services');
      const d = Array.isArray(svc) ? svc.find((x) => x && x.domain === 'notify') : null;
      return d && d.services ? Object.keys(d.services).filter((n) => /^[a-z0-9_]{1,100}$/.test(n) && n !== 'send_message' && n !== 'persistent_notification').map((n) => 'notify.' + n) : [];
    },
    async notify(service, title, message, target) {
      if (!NOTIFY_ID.test(String(service))) throw Object.assign(new Error('Not a notify service'), { status: 400 });
      try { await req('/api/services/notify/' + service.slice(7), { method: 'POST', body: JSON.stringify({ title: String(title).slice(0, 100), message: String(message).slice(0, 300), ...(target ? { target: [String(target)] } : {}) }) }); } catch (e) { throw Object.assign(new Error('Home Assistant couldn’t send through ' + service + (e.message ? ' (' + e.message.replace(/^Home Assistant /, '') + ')' : '')), { status: 502, cause: e }); }
    },
    async haComponents() { const c = await req('/api/config'); return Array.isArray(c && c.components) ? c.components : []; },
    async createScene(sceneId, entities) {
      if (!/^[a-z0-9_]{1,60}$/.test(String(sceneId))) throw Object.assign(new Error('Bad scene id'), { status: 400 });
      await req('/api/services/scene/create', { method: 'POST', body: JSON.stringify({ scene_id: sceneId, entities }) });
    },
    allLights,
    async discover(known = []) {
      const skip = new Set(known);
      return (await allLights()).filter((l) => !skip.has(l.id));
    },
    async states(ids) {
      const want = new Set(ids);
      const out = {};
      for (const l of await allLights()) if (want.has(l.id)) out[l.id] = l;
      return out;
    },
    async setLight(id, patch) {
      if (!LIGHT_ID.test(String(id))) throw Object.assign(new Error('Not a light'), { status: 400 });
      if (patch.on === true || patch.bri != null) faded.delete(id);
      if (patch.fade > 0 && typeof patch.on === 'boolean') {
        let st = null;
        try { st = await req('/api/states/' + id); } catch (e) { st = null; }
        const sf = st && st.attributes ? Number(st.attributes.supported_features) : NaN;
        /* the bulb says it can fade itself (feature bit 32): let it. Otherwise Harbour steps the brightness. */
        if (!(sf & 32)) return softFade(id, patch, st);
        if (patch.on === false) { const lv = pctOf(st); if (st && st.state === 'on' && lv && lv > 10) faded.set(id, { bri: lv, at: Date.now() }); }
      }
      return direct(id, patch);
    },
  };
}

module.exports = { create };
