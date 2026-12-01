/* Kindlewick light effects: the shared recipe book.
   The server uses it to run effects on real lights, and the app uses it for the preview and for demo mode.
   An effect is a small object: { k: 'candle', speed: 1, colors: ['#ff0000'], style: 'fade', bri: 80 }.
   make(spec) gives a run with step() -> { patch: { bri, color, fade }, wait: milliseconds }.
   Nothing here flashes fast: no step is shorter than 400 ms, and jumps wait at least 1.5 seconds. */
(function (root) {
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const hex = (r, g, b) => '#' + [r, g, b].map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0')).join('');
  const parse = (h) => { const n = parseInt(String(h).slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, t) => { const A = parse(a), B = parse(b); return hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t); };
  const hsv = (h, s, v) => {
    h = (((h % 360) + 360) % 360) / 60; const c = v * s, x = c * (1 - Math.abs((h % 2) - 1)), m = v - c; let r = 0, g = 0, b = 0;
    if (h < 1) { r = c; g = x; } else if (h < 2) { r = x; g = c; } else if (h < 3) { g = c; b = x; } else if (h < 4) { g = x; b = c; } else if (h < 5) { r = x; b = c; } else { r = c; b = x; }
    return hex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  /* walk smoothly around a list of colours; pos 0..1 is one full lap */
  const lap = (cols, pos) => { const n = cols.length, p = (((pos % 1) + 1) % 1) * n, i = Math.floor(p), f = p - i; const e = f * f * (3 - 2 * f); return mix(cols[i % n], cols[(i + 1) % n], e); };
  const wave = (ms, period) => 0.5 - 0.5 * Math.cos((2 * Math.PI * ms) / period);

  const PRESETS = [
    { k: 'candle', name: 'Candle', note: 'A soft, flickering flame.', colors: ['#ff8a1e', '#ffb347'], group: 'Cozy' },
    { k: 'fire', name: 'Fireplace', note: 'Glowing embers and flames.', colors: ['#ff2a00', '#ff6a00', '#ffa000'], group: 'Cozy' },
    { k: 'breathe', name: 'Breathe', note: 'Slowly fades up and down.', colors: ['#ff9a3c'], group: 'Calm' },
    { k: 'sunset', name: 'Sunset', note: 'Gold to pink to purple, then back.', colors: ['#ffd066', '#ff9a3c', '#ff5a4f', '#c2368a', '#5a3ea6'], group: 'Calm' },
    { k: 'ocean', name: 'Ocean', note: 'Drifting blues and teals.', colors: ['#0a5fd8', '#0aa5c9', '#12d8c0'], group: 'Calm' },
    { k: 'aurora', name: 'Aurora', note: 'Green, teal and violet ribbons.', colors: ['#16e08a', '#18b7c9', '#5b5bf0', '#b04bd9'], group: 'Calm' },
    { k: 'twinkle', name: 'Twinkle', note: 'Warm light with little sparkles.', colors: ['#ffd9a0', '#ffffff'], group: 'Fun' },
    { k: 'rainbow', name: 'Rainbow', note: 'Every colour, one after another.', colors: ['#ff2a2a', '#ffd400', '#2ae04a', '#2a7bff', '#b02aff'], group: 'Fun' },
    { k: 'party', name: 'Party', note: 'A new bright colour every couple of seconds.', colors: ['#ff2a8a', '#2ae0ff', '#ffe02a', '#8a2aff'], group: 'Fun' },
    { k: 'christmas', name: 'Christmas', note: 'Red, green, gold and white.', colors: ['#ff1a1a', '#17c42a', '#ffb52e', '#fff2dc'], group: 'Christmas' },
    { k: 'candycane', name: 'Candy cane', note: 'Red and white, taking turns.', colors: ['#ff1a2a', '#fff6f0'], group: 'Christmas' },
    { k: 'snowy', name: 'Snowy night', note: 'Cool whites and icy blues.', colors: ['#cfe6ff', '#f2f8ff', '#8fb8ff'], group: 'Christmas' },
  ];
  const KNOWN = new Set(PRESETS.map((p) => p.k).concat(['custom']));
  const STYLES = ['fade', 'jump', 'twinkle', 'breathe'];

  function clean(spec) {
    if (!spec || typeof spec !== 'object' || !KNOWN.has(spec.k)) return null;
    const out = { k: spec.k, speed: clamp(Number(spec.speed) || 1, 0.25, 3) };
    if (Array.isArray(spec.colors)) out.colors = spec.colors.filter((c) => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c)).slice(0, 4).map((c) => c.toLowerCase());
    if (spec.k === 'custom') {
      if (!out.colors || !out.colors.length) out.colors = ['#ff9a3c', '#3c9aff'];
      out.style = STYLES.includes(spec.style) ? spec.style : 'fade';
    }
    if (spec.bri != null) out.bri = clamp(Math.round(Number(spec.bri) || 80), 5, 100);
    return out;
  }
  const nameOf = (spec) => { if (!spec) return ''; if (spec.k === 'custom') return 'Custom'; const p = PRESETS.find((x) => x.k === spec.k); return p ? p.name : ''; };

  function make(input) {
    const spec = clean(input) || { k: 'candle', speed: 1 };
    const sp = spec.speed, cap = (spec.bri || 100) / 100, t0 = Date.now();
    const el = () => Date.now() - t0;
    const out = (bri, color, fade, wait) => ({ patch: { bri: clamp(Math.round(bri * cap), 1, 100), color, fade }, wait: Math.max(400, Math.round(wait)) });
    let n = 0;
    const cols = (def) => (spec.colors && spec.colors.length ? spec.colors : def);
    switch (spec.k) {
      case 'candle': return { step() { const dip = Math.random() < 0.1; return out(dip ? rnd(18, 30) : rnd(38, 72), mix('#ff8a1e', '#ffb347', Math.random()), 0.6, rnd(450, 900) / sp); } };
      case 'fire': return { step() { const c = lap(['#ff2a00', '#ff6a00', '#ffa000', '#ff4400'], Math.random()); return out(rnd(40, 92), c, 0.7, rnd(600, 1200) / sp); } };
      case 'breathe': return { step() { const c = cols(['#ff9a3c'])[0]; return out(10 + 90 * wave((el() + 500) * sp, 8000), c, 0.5, 500); } };
      case 'rainbow': return { step() { return out(85, hsv(((el() + 700) * sp / 60000) * 360, 1, 1), 0.7, 700); } };
      case 'aurora': return { step() { const t = (el() + 800) * sp; return out(45 + 35 * wave(t, 17000), lap(['#16e08a', '#18b7c9', '#5b5bf0', '#b04bd9'], t / 52000), 0.8, 800); } };
      case 'ocean': return { step() { const t = (el() + 800) * sp; return out(45 + 30 * wave(t, 13000), lap(['#0a5fd8', '#0aa5c9', '#12d8c0'], t / 36000), 0.8, 800); } };
      case 'sunset': return { step() { const t = (el() + 1500) * sp, p = wave(t, 300000); return out(75 - 40 * p, lap(['#ffd066', '#ff9a3c', '#ff5a4f', '#c2368a', '#5a3ea6', '#5a3ea6'], p * 0.8), 1.5, 1500); } };
      case 'twinkle': return { step() { if (Math.random() < 0.3) { n = 1; return out(100, pick(['#ffffff', '#fff0cc']), 0.2, rnd(420, 700)); } n = 0; return out(rnd(40, 60), '#ffd9a0', 0.5, rnd(600, 1500) / sp); } };
      case 'party': return { step() { return out(90, hsv(rnd(0, 360), 1, 1), 1, 2000 / sp); } };
      case 'christmas': { const C = ['#ff1a1a', '#17c42a', '#ffb52e', '#fff2dc']; return { step() { const c = C[n++ % C.length]; return out(n % 4 === 0 ? 70 : 90, c, 1.4, 3000 / sp); } }; }
      case 'candycane': { const C = ['#ff1a2a', '#fff6f0']; return { step() { return out(88, C[n++ % 2], 1.2, 2600 / sp); } }; }
      case 'snowy': return { step() { if (Math.random() < 0.25) return out(100, '#ffffff', 0.25, rnd(450, 800)); return out(rnd(38, 80), pick(['#cfe6ff', '#f2f8ff', '#8fb8ff']), 1, rnd(900, 2200) / sp); } };
      case 'custom': {
        const C = cols(['#ff9a3c', '#3c9aff']);
        if (spec.style === 'jump') return { step() { return out(90, C[n++ % C.length], 0.4, Math.max(1500, 3000 / sp)); } };
        if (spec.style === 'twinkle') return { step() { const c = C[0]; if (Math.random() < 0.3) return out(100, C[C.length > 1 ? 1 : 0], 0.2, rnd(420, 700)); return out(rnd(35, 65), c, 0.5, rnd(600, 1500) / sp); } };
        if (spec.style === 'breathe') return { step() { const t = (el() + 500) * sp, c = C[Math.floor(t / 8000) % C.length]; return out(10 + 90 * wave(t, 8000), c, 0.5, 500); } };
        return { step() { return out(85, C.length > 1 ? lap(C, ((el() + 700) * sp) / (C.length * 7000)) : C[0], 0.7, 700); } };
      }
    }
    return { step() { return out(60, '#ffb347', 0.5, 1000); } };
  }


  /* The player turns those steps into a smooth stream: it glides from the last colour to the next target a little at a time (every tick),
     so a light fades through the colours instead of jumping. Brightness glides on an even-looking curve. */
  const G = 2.2;
  function player(input) {
    const m = make(input);
    let seg = null, cur = null, lastKey = '';
    return {
      /* now: ms. Returns { patch: { bri, color, fade }, first } or null when nothing changed since the last tick. */
      tick(now, tickMs) {
        if (!seg || now >= seg.end) {
          const s = m.step(), to = { bri: s.patch.bri, color: s.patch.color };
          seg = { from: cur || to, to, t0: now, ramp: Math.min(s.patch.fade * 1000, s.wait), end: now + s.wait };
        }
        const k = seg.ramp > 0 ? clamp((now - seg.t0) / seg.ramp, 0, 1) : 1;
        const bri = Math.pow((1 - k) * Math.pow(seg.from.bri, 1 / G) + k * Math.pow(seg.to.bri, 1 / G), G);
        const color = mix(seg.from.color, seg.to.color, k);
        cur = { bri, color };
        const key = Math.round(bri) + color;
        if (key === lastKey) return null;
        const first = lastKey === '';
        lastKey = key;
        return { patch: { bri: clamp(Math.round(bri), 1, 100), color, fade: first ? 0 : Math.max(0.15, (tickMs || 200) / 1000 * 1.2) }, first };
      },
    };
  }
  const api = { PRESETS, clean, make, player, nameOf, STYLES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KWFX = api;
})(typeof window !== 'undefined' ? window : globalThis);
