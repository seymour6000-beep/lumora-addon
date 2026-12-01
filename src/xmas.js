
/* ---- Lumora 4.5: Christmas season (Dec 1 to Jan 5) ---- */
(function(){
  if(document.documentElement.dataset.popout==='1') return;
  const root=document.documentElement;
  const KEY='hub-seasonal';
  const qs=new URLSearchParams(location.search).get('season');
  /* an "off" you chose in one season only lasts for that season, so Christmas comes back every Dec 1 */
  const seasonYear=d=>d.getMonth()===0?d.getFullYear()-1:d.getFullYear();
  const pref=()=>{ try{ const v=localStorage.getItem(KEY)||'auto'; if(v==='off'){ const y=localStorage.getItem(KEY+'-yr'); if(y&&y!==String(seasonYear(new Date()))) return 'auto'; } return v; }catch(e){ return 'auto'; } };
  const inSeason=d=>{ const m=d.getMonth(), day=d.getDate(); return m===11||(m===0&&day<=5); };
  const isOn=()=>qs==='xmas'?true:qs==='off'?false:pref()==='off'?false:inSeason(new Date());
  /* festive scenes: always available, so rules can use them */
  try{ SCENES.Christmas={'*':{on:true,bri:60,color:'#ff4a3d'}}; SCENES['Christmas tree']={'*':{on:true,bri:55,color:'#3ddc84'}}; SCENES['Christmas gold']={'*':{on:true,bri:50,color:'#ffc65c'}}; }catch(e){}
  let flakes=null, cv=null, raf=0, garland=null;
  /* a pine garland that swags across the top, with ribbon bows at the hooks and little lights hanging from it */
  function drawGarland(){
    if(!garland) return;
    const W=Math.max(320,innerWidth), n=Math.max(3,Math.round(W/260)), sw=W/n, H=34, hook=-1, depth=12;
    const COL=['#ff4d4d','#ffc65c','#4ddc84','#6fb8ff','#ff9ad5'];
    let rope='', needles='', bulbs='', bows='', k=0;
    for(let i=0;i<n;i++){
      const x0=i*sw, x1=x0+sw, cx=(x0+x1)/2, cy=hook+depth*2;
      rope+='M'+x0.toFixed(1)+' '+hook+' Q'+cx.toFixed(1)+' '+cy+' '+x1.toFixed(1)+' '+hook+' ';
      for(let j=1;j<=6;j++){
        const t=j/7, x=(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*x1, y=(1-t)*(1-t)*hook+2*(1-t)*t*cy+t*t*hook, c=COL[k++%COL.length];
        bulbs+='<g class="gb" style="--d:'+(-(k*.53)).toFixed(2)+'s"><path d="M'+x.toFixed(1)+' '+(y+4).toFixed(1)+'v3" stroke="#1b3a2a" stroke-width="1.4"/><ellipse cx="'+x.toFixed(1)+'" cy="'+(y+9).toFixed(1)+'" rx="3" ry="4.2" fill="'+c+'"/><ellipse cx="'+x.toFixed(1)+'" cy="'+(y+9).toFixed(1)+'" rx="6.5" ry="7.5" fill="'+c+'" opacity=".22"/></g>';
      }
      bows+='<g transform="translate('+x0.toFixed(1)+' '+hook+')"><path d="M0 2 L-11 -4 L-11 9Z M0 2 L11 -4 L11 9Z" fill="#d12f3f"/><circle cx="0" cy="2" r="3.4" fill="#ff6b6b"/><path d="M-2 5 L-5 15 M2 5 L5 15" stroke="#d12f3f" stroke-width="3" stroke-linecap="round"/></g>';
    }
    bows+='<g transform="translate('+W+' '+hook+')"><path d="M0 2 L-11 -4 L-11 9Z" fill="#d12f3f"/><circle cx="0" cy="2" r="3.4" fill="#ff6b6b"/></g>';
    garland.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" width="'+W+'" height="'+H+'"><path d="'+rope+'" fill="none" stroke="#1f5a3a" stroke-width="7" stroke-linecap="round"/><path d="'+rope+'" fill="none" stroke="#2f8f58" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 4"/><path d="'+rope+'" fill="none" stroke="#7bd6a0" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="1 7" opacity=".7"/>'+bulbs+bows+'</svg>';
  }
  addEventListener('resize',()=>{ clearTimeout(drawGarland.t); drawGarland.t=setTimeout(drawGarland,150); });
  function snowOn(){
    if(cv||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cv=document.createElement('canvas'); cv.id='xsnow'; cv.setAttribute('aria-hidden','true'); document.body.appendChild(cv);
    const c=cv.getContext('2d'); let w=0,h=0;
    const fit=()=>{ const f=parseFloat(document.documentElement.style.zoom)||1, d=window.__dpr||devicePixelRatio||1; w=Math.ceil(innerWidth/f); h=Math.ceil(innerHeight/f); cv.width=w*d; cv.height=h*d; cv.style.width=w+'px'; cv.style.height=h+'px'; c.setTransform(d,0,0,d,0,0); }; fit(); addEventListener('resize',fit);
    /* two layers: small slow flakes far away, bigger softer ones close up */
    flakes=Array.from({length:90},(_,i)=>{ const near=i%3===0; return {x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:near?2.2+Math.random()*2.4:.8+Math.random()*1.4,v:near?.7+Math.random()*.8:.25+Math.random()*.45,d:Math.random()*6.28,a:near?.9:.55,near}; });
    let last=0;
    const step=t=>{ raf=requestAnimationFrame(step); if(document.hidden||t-last<33) return; last=t; c.clearRect(0,0,w,h);
      for(const f of flakes){ f.y+=f.v; f.d+=.012; f.x+=Math.sin(f.d)*(f.near?.55:.3)+.12; if(f.y>h+6){ f.y=-6; f.x=Math.random()*w; } if(f.x>w+6) f.x=-6;
        const g=c.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r*(f.near?1.8:1.3)); g.addColorStop(0,'rgba(255,255,255,'+f.a+')'); g.addColorStop(f.near?.45:.6,'rgba(255,255,255,'+f.a*.55+')'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(f.x,f.y,f.r*(f.near?1.8:1.3),0,6.283); c.fill(); } };
    raf=requestAnimationFrame(step);
  }
  function snowOff(){ if(raf) cancelAnimationFrame(raf); raf=0; if(cv){ cv.remove(); cv=null; } }
  function apply(){
    const on=isOn(); const was=root.dataset.season==='xmas';
    if(on){ root.dataset.season='xmas'; if(!garland){ garland=document.createElement('div'); garland.id='garland'; garland.setAttribute('aria-hidden','true'); document.body.appendChild(garland); drawGarland(); } snowOn(); }
    else { delete root.dataset.season; if(garland){ garland.remove(); garland=null; } snowOff(); }
    if(on!==was){ try{ window.__paintRoom&&window.__paintRoom(); }catch(e){} }
  }
  /* Christmas automations: added once per year, and switched off again after Jan 5. Delete them and they stay deleted. */
  function automations(){
    try{
      const d=new Date(), yr=d.getMonth()===0?d.getFullYear()-1:d.getFullYear();
      const done=localStorage.getItem('hub-xmas-set');
      if(inSeason(d)&&pref()!=='off'&&document.body.dataset.auth==='in'&&done!==String(yr)){
        const sun=hasLoc();
        const add=(id,name,t,acts)=>{ if(!rules.some(r=>r.id===id)) rules.push({id,on:true,name,t,c:[],acts,once:false,last:null,count:0}); };
        add('xmas-on','Christmas lights at sunset',sun?{type:'sun',which:'sunset',off:0}:{type:'time',at:'16:30',days:ALLDAYS},[{k:'scene',name:'Christmas'}]);
        add('xmas-tree','Switch to green at 8 pm',{type:'time',at:'20:00',days:ALLDAYS},[{k:'scene',name:'Christmas tree'}]);
        add('xmas-off','Christmas lights off at bedtime',{type:'time',at:'23:00',days:ALLDAYS},[{k:'scene',name:'All off'}]);
        saveRules(); try{ renderRules(); }catch(e){}
        localStorage.setItem('hub-xmas-set',String(yr)); try{ log('Christmas automations added'); }catch(e){}
      } else if(!inSeason(d)&&localStorage.getItem('hub-xmas-set')){
        let n=0; rules.forEach(r=>{ if(/^xmas-/.test(r.id)&&r.on){ r.on=false; n++; } });
        if(n){ saveRules(); try{ renderRules(); }catch(e){} }
        localStorage.removeItem('hub-xmas-set');
      }
    }catch(e){}
  }
  window.__xmas={isOn,apply,automations,toggle:()=>{ try{ const off=isOn(); localStorage.setItem(KEY,off?'off':'on'); localStorage.setItem(KEY+'-yr',String(seasonYear(new Date()))); }catch(e){} apply(); }};
  apply(); setInterval(()=>{ apply(); automations(); },60000);
  new MutationObserver(()=>automations()).observe(document.body,{attributes:true,attributeFilter:['data-auth']});
  setTimeout(automations,1500);
})();
