
/* ==== Harbour 11 ==== */
(function(){
  const root=document.documentElement, popout=root.dataset.popout==='1';
  const $id=id=>document.getElementById(id);
  const ls={get(k,d){ try{ const v=localStorage.getItem(k); return v==null?d:v; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }};

  /* ---- seasons besides Christmas (Christmas keeps its own garland and snow) ---- */
  function easter(y){ const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1; return new Date(y,mo-1,da); }
  function seasonFor(d){
    const m=d.getMonth()+1, day=d.getDate();
    if(m===2&&day>=10&&day<=14) return ['valentine','Valentine’s'];
    if(m===3&&day>=14&&day<=17) return ['stpat','St. Patrick’s'];
    const e=easter(d.getFullYear()), diff=Math.round((new Date(d.getFullYear(),d.getMonth(),day)-e)/864e5);
    if(diff>=-2&&diff<=1) return ['easter','Easter'];
    if((m===6&&day>=28)||(m===7&&day<=1)) return ['canada','Canada Day'];
    if(m===10&&day>=24) return ['halloween','Halloween'];
    return null;
  }
  const seasonYear=d=>d.getMonth()===0?d.getFullYear()-1:d.getFullYear();
  const seasonsOn=()=>{ if(ls.get('hub-seasonal','auto')!=='off') return true; const y=ls.get('hub-seasonal-yr',''); return !!y&&y!==String(seasonYear(new Date())); };
  function applySeason(){
    const d=new Date(), q=new URLSearchParams(location.search).get('season');
    root.dataset.ny=(seasonsOn()&&((d.getMonth()===11&&d.getDate()===31)||(d.getMonth()===0&&d.getDate()===1)))||q==='newyear'?'1':'';
    if(root.dataset.season==='xmas') return;
    const s=q&&q!=='xmas'&&q!=='off'&&q!=='newyear'?[q]:(seasonsOn()?seasonFor(d):null);
    if(s) root.dataset.season=s[0]; else if(root.dataset.season&&root.dataset.season!=='xmas') delete root.dataset.season;
  }
  applySeason(); setInterval(applySeason,30*60*1000);
  window.__hbSeason=()=>seasonFor(new Date());

  /* ---- design picker: groups and "follow my device" ---- */
  const LIGHT=['daylight','porcelain','sea glass','blizzard','driftwood','snowy christmas'];
  const isLight=n=>LIGHT.includes(String(n).toLowerCase());
  const box=$id('designs');
  if(box&&!popout){
    const head=(before,txt)=>{ const b=box.querySelector('.dbtn[data-n="'+before+'"]'); if(!b) return; const h=document.createElement('div'); h.className='hbdg'; h.textContent=txt; b.before(h); };
    head('Harbour','New for Harbour'); head('Nocturne','From Kindlewick'); head('Snowy Christmas','For the holidays');
    const row=document.createElement('label'); row.className='hbfollow';
    row.innerHTML='<span>Follow my device: light by day, dark at night<br><span class="sub">While this is on, the design you pick is kept for that time of day</span></span><button type="button" class="sw" role="switch" aria-label="Follow my device"><i></i></button>';
    box.after(row);
    const sw=row.querySelector('.sw'), mq=matchMedia('(prefers-color-scheme: dark)');
    const on=()=>ls.get('hub-follow','0')==='1';
    const paint=()=>{ sw.classList.toggle('on',on()); sw.setAttribute('aria-checked',String(on())); };
    const follow=()=>{ if(!on()) return; const want=mq.matches?ls.get('hub-dark','Harbour'):ls.get('hub-light','Sea glass'); if(typeof setDesign==='function') setDesign(want); };
    sw.onclick=e=>{ e.preventDefault(); ls.set('hub-follow',on()?'0':'1'); paint(); follow(); };
    box.addEventListener('click',e=>{ const b=e.target.closest('.dbtn'); if(!b) return; ls.set(on()?(mq.matches?'hub-dark':'hub-light'):(isLight(b.dataset.n)?'hub-light':'hub-dark'),b.dataset.n); });
    if(mq.addEventListener) mq.addEventListener('change',follow);
    paint(); follow();
  }
  try{ if(typeof LIGHTTHEME!=='undefined') LIGHT.forEach(n=>{ if(!LIGHTTHEME.includes(n)) LIGHTTHEME.push(n); }); }catch(e){}

  /* ---- snooze alerts from the bell ---- */
  const snoozeUntil=()=>Number(ls.get('hub-snooze','0'))||0;
  const snoozed=()=>Date.now()<snoozeUntil();
  try{ const _t=toast; toast=function(m,tips,o){ if(snoozed()&&tips&&tips.length) return; return _t.apply(this,arguments); }; }catch(e){}
  if(window.__beep){ const _b=window.__beep; window.__beep=function(){ if(snoozed()) return false; return _b.apply(this,arguments); }; }
  function snoozeUI(){
    const m=$id('bellMenu'); if(!m||m.querySelector('.hbsnz')) return;
    const w=document.createElement('div'); w.className='hbsnz';
    const msg=document.createElement('span'); msg.className='hbsnzmsg';
    const tom=()=>{ const d=new Date(); d.setDate(d.getDate()+(d.getHours()>=7?1:0)); d.setHours(7,0,0,0); return d.getTime(); };
    const opts=[['1 hour',()=>Date.now()+36e5],['4 hours',()=>Date.now()+4*36e5],['Until morning',tom],['Off',()=>0]];
    const paint=()=>{ const u=snoozeUntil(); msg.textContent=snoozed()?'Pop-up alerts and beeps are snoozed until '+new Date(u).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})+'. Phone alerts still go out.':'Snooze pop-up alerts and beeps:'; w.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k==='Off'?!snoozed():false))); };
    w.append(msg);
    opts.forEach(([k,f])=>{ const b=document.createElement('button'); b.type='button'; b.dataset.k=k; b.textContent=k; b.onclick=e=>{ e.stopPropagation(); ls.set('hub-snooze',String(f())); paint(); }; w.append(b); });
    const head=m.querySelector('.bmhead'); (head||m.firstChild).after(w); paint(); setInterval(paint,60000);
  }

  /* ---- quieter sounds at night (10 pm to 7 am) ---- */
  const night=()=>{ const h=new Date().getHours(); return ls.get('hub-quiet','1')==='1'&&(h>=22||h<7); };
  const softly=f=>function(){ if(!night()||typeof settings==='undefined') return f.apply(this,arguments); const v=settings.volume; settings.volume=Math.round(v*.4); try{ return f.apply(this,arguments); } finally{ settings.volume=v; } };
  try{ chime=softly(chime); }catch(e){}
  try{ bootSound=softly(bootSound); }catch(e){}

  /* ---- Ctrl+K also finds settings ---- */
  window.__hbCmd=()=>{
    const out=[], seen=new Set(), sec=document.querySelector('section[data-tab="Settings"]'); if(!sec) return out;
    sec.querySelectorAll('.srow>span:first-child,.srow>label:first-child,.panel>h3').forEach(el=>{
      const t=(el.childNodes[0]&&el.childNodes[0].textContent||el.textContent).trim(); if(!t||t.length>70||seen.has(t)) return; seen.add(t);
      out.push({g:'Settings',ic:'sliders',t:t,k:'setting settings '+t,run:()=>{ try{ showTab('Settings'); const q=$id('setQ'); q.value=t; q.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){} }});
    });
    return out;
  };

  if(popout) return;

  /* ---- the upgraded dock ---- */
  const tabs=$id('tabs'); if(!tabs) return;
  const badge=go=>{ const t=tabs.querySelector('.tab[data-go="'+go+'"]'); if(!t) return null; let b=t.querySelector('.hbbadge'); if(!b){ b=document.createElement('b'); b.className='hbbadge'; b.hidden=true; b.setAttribute('aria-hidden','true'); t.appendChild(b); } return b; };
  const sep=document.createElement('span'); sep.className='hbsep'; sep.setAttribute('aria-hidden','true');
  const q=document.createElement('div'); q.className='hbq';
  const off=document.createElement('button'); off.type='button'; off.className='hboff'; off.textContent='All lights off'; off.onclick=()=>{ const a=$id('alloff'); if(a) a.click(); };
  const np=document.createElement('button'); np.type='button'; np.className='hbnp'; np.hidden=true; np.onclick=()=>{ try{ showTab('More'); }catch(e){} };
  q.append(off,np);
  const clk=document.createElement('div'); clk.className='hbclk'; clk.setAttribute('aria-hidden','true'); clk.innerHTML='<b></b><small></small>';
  tabs.append(sep,q,clk);
  function tick(){
    const d=new Date(), h=d.getHours(), m=String(d.getMinutes()).padStart(2,'0');
    let tf='12'; try{ tf=settings.timeFormat||'12'; }catch(e){}
    clk.querySelector('b').textContent=tf==='24'?String(h).padStart(2,'0')+':'+m:((h%12)||12)+':'+m;
    let lit=0, tot=0; try{ tot=state.length; lit=state.filter(x=>x.on&&x.online!==false).length; }catch(e){}
    let tp=(($id('wxTemp')||{}).textContent||'').trim(); if(!/\d/.test(tp)) tp='';
    clk.querySelector('small').textContent=[tp.trim(),lit+' on'].filter(Boolean).join(' · ');
    off.disabled=!lit;
    let p=null; try{ p=(window.__musicPlayers&&window.__musicPlayers()||[]).find(x=>x.state==='playing'); }catch(e){}
    np.hidden=!p; if(p) np.textContent='Playing · '+(p.title||p.name||'music');
    const n=Math.max(document.querySelectorAll('#noteList .nitem').length,document.querySelectorAll('#noteListM .nitem').length), a=badge('Activity'); if(a){ a.hidden=!n; a.textContent=n>9?'9+':String(n); }
    const al=$id('tbAl'), s=badge('Sky'); if(s){ const w=al&&!al.hidden&&al.querySelector('.chip.yellow,.chip.orange,.chip.red,.chip.watch'); s.hidden=!w; s.textContent='!'; }
    snoozeUI();
  }
  tick(); setInterval(tick,2000);
})();
