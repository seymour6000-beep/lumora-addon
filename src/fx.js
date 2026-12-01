
/* ---- 10.1: light effects (candle, rainbow, Christmas, your own) ---- */
(function(){
  if(!window.KWFX) return;
  const F=window.KWFX, isRemote=()=>typeof REMOTE!=='undefined'&&REMOTE;
  const raw=adapter.set.bind(adapter);
  const demo=new Map();   /* demo mode: the browser steps the light itself */
  const eff=d=>d&&d.effect&&F.clean(d.effect)?d.effect:null;
  function stopDemo(id){ const r=demo.get(id); if(r){ r.stop=true; clearTimeout(r.t); demo.delete(id); } }
  /* any other command to a light ends its effect. Turning it off, then on, brings back how it looked before the effect. */
  const look=p=>!p?{}:(p.temp&&!p.color?{temp:p.temp,bri:p.bri}:{color:p.color,bri:p.bri});
  const plain=p=>p.bri==null&&p.color==null&&p.temp==null;
  adapter.set=function(id,patch,...rest){
    if(patch&&!patch.__fx&&('on' in patch||'bri' in patch||'color' in patch||'temp' in patch)){
      const d=state.find(x=>x.id===id), local=!isRemote();
      if(d&&d.effect){
        d.effect=null; stopDemo(id); raw(id,{effect:null});
        if(local){
          const pre=d.fxPre;
          if(patch.on===false&&pre) raw(id,{fxPend:pre,fxPre:null});
          else if(patch.on===true&&plain(patch)&&pre){ patch=Object.assign({},patch,look(pre)); raw(id,{fxPre:null}); }
          else raw(id,{fxPre:null,fxPend:null});
        }
      }else if(local&&d&&d.fxPend){
        if(patch.on===true&&plain(patch)) patch=Object.assign({},patch,look(d.fxPend));
        if(patch.on===true||!plain(patch)) raw(id,{fxPend:null});
      }
    }
    return raw(id,patch,...rest);
  };
  let lastPaint=0;
  function startDemo(id,spec){
    stopDemo(id);
    const r={stop:false,p:F.player(spec),t:null}; demo.set(id,r);
    const tick=async()=>{
      if(r.stop) return;
      const t0=Date.now(), s=r.p.tick(t0,200);
      if(s){ const patch=Object.assign({},s.patch); if(s.first){ patch.on=true; delete patch.fade; } try{ await raw(id,patch); }catch(e){} }
      if(r.stop) return;
      if(s&&Date.now()-lastPaint>350){ lastPaint=Date.now(); try{ state=await adapter.list(); render(); }catch(e){} }
      r.t=setTimeout(tick,Math.max(40,200-(Date.now()-t0)));
    };
    tick();
  }
  async function start(id,spec){
    const d=state.find(x=>x.id===id); const clean=F.clean(spec); if(!d||!clean) return false;
    if(isRemote()){
      const r=await srvApi('POST','/api/devices/'+encodeURIComponent(id)+'/effect',{spec:clean});
      if(!r.ok){ toast((r.json&&r.json.message)||'Couldn’t start that effect.'); return false; }
      d.effect=r.json.effect||clean;
    }else{
      if(!d.effect) await raw(id,{fxPre:{on:d.on,bri:d.bri,color:d.color||null,temp:d.temp||null},fxPend:null});
      d.effect=clean; startDemo(id,clean);
    }
    await raw(id,{effect:d.effect}); save(); render(); log(d.name+': '+F.nameOf(clean)+' effect on'); return true;
  }
  async function stop(id){
    const d=state.find(x=>x.id===id); if(!d) return;
    if(isRemote()) await srvApi('POST','/api/devices/'+encodeURIComponent(id)+'/effect',{stop:true});
    const pre=d.fxPre;
    stopDemo(id); d.effect=null; await raw(id,{effect:null});
    if(!isRemote()&&pre){ if(pre.on===false) await raw(id,{on:false,fxPre:null,fxPend:pre}); else await raw(id,Object.assign({on:true,fxPre:null},look(pre))); }
    try{ state=await adapter.list(); }catch(e){}
    save(); render(); log(d.name+': effect stopped');
  }
  window.__fxStart=start; window.__fxStop=stop;

  /* the button on each light card */
  window.__fxCard=function(el,d){
    const b=el.querySelector('.fxbtn'); if(!b) return; const e=eff(d);
    b.textContent=e?'Effect: '+F.nameOf(e):'Effects'; b.classList.toggle('on',!!e);
    b.setAttribute('aria-label',e?'Change or stop the '+F.nameOf(e)+' effect on '+d.name:'Add an effect to '+d.name);
    el.classList.toggle('fxrun',!!e);
    /* the auto-off countdown, when one is running */
    const acts=el.querySelector('.acts'); let tb=el.querySelector('.tmrb');
    if(d.offAt&&d.offAt>Date.now()){ if(!tb&&acts){ tb=document.createElement('span'); tb.className='tmrb'; acts.appendChild(tb); } if(tb){ tb.dataset.at=d.offAt; tb.textContent=left(d.offAt); } }
    else if(tb) tb.remove();
  };
  function left(at){ const s=Math.max(0,Math.round((at-Date.now())/1000)); return s>=90?'Off in '+Math.ceil(s/60)+' min':s>0?'Off in '+s+' s':'Turning off'; }
  window.__tmrLeft=left;
  setInterval(()=>{ document.querySelectorAll('.tmrb[data-at]').forEach(t=>{ const at=+t.dataset.at; if(at<=Date.now()-2000) t.remove(); else t.textContent=left(at); }); const g=window.__grpStrip; if(g){ try{ g(true); }catch(e){} } },1000);

  const gradient=cols=>cols.length>1?'linear-gradient(110deg,'+cols.join(',')+')':cols[0];
  let wrap=null, curId=null, last=null, custom={colors:['#ff9a3c','#3c9aff','#ffffff','#ff3c7a'],use:[true,true,false,false],style:'fade'};
  const H=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function build(){
    wrap=document.createElement('div'); wrap.id='fxDlg'; wrap.className='dlgwrap'; wrap.hidden=true;
    const groups=['Cozy','Calm','Fun','Christmas'];
    const grid=groups.map(g=>'<h4 class="fxh">'+g+'</h4><div class="fxgrid">'+F.PRESETS.filter(p=>p.group===g).map(p=>
      '<button type="button" class="fxp" data-k="'+p.k+'"><i class="fxsw" style="background:'+gradient(p.colors)+'"></i><b>'+H(p.name)+'</b><small>'+H(p.note)+'</small></button>').join('')+'</div>').join('');
    const cc=[0,1,2,3].map(i=>'<label class="fxc"><input type="checkbox" data-u="'+i+'"'+(custom.use[i]?' checked':'')+(i<2?' disabled':'')+' aria-label="Use colour '+(i+1)+'"><input type="color" data-c="'+i+'" value="'+custom.colors[i]+'" aria-label="Colour '+(i+1)+'"></label>').join('');
    wrap.innerHTML='<div class="dlg fxdlg" role="dialog" aria-modal="true" aria-labelledby="fxT"><h3 id="fxT">Effects</h3><p class="sub" id="fxL"></p>'
      +'<div class="fxnow" id="fxNow" hidden><span id="fxNowT"></span><button class="btn" id="fxStop" type="button">Stop</button></div>'
      +'<div class="fxrow"><label>Speed <select id="fxSpd"><option value="0.5">Slow</option><option value="1" selected>Normal</option><option value="2">Fast</option></select></label>'
      +'<label>Brightness <select id="fxBri"><option value="40">Low</option><option value="70">Medium</option><option value="100" selected>Full</option></select></label></div>'
      +grid
      +'<h4 class="fxh">Your own</h4><div class="fxcust"><div class="fxcols">'+cc+'</div>'
      +'<label>Style <select id="fxSty"><option value="fade">Fade between colours</option><option value="jump">Jump between colours</option><option value="twinkle">Twinkle</option><option value="breathe">Breathe</option></select></label>'
      +'<button class="btn primary" id="fxGo" type="button">Start your effect</button></div>'
      +'<p class="sub fxnote">Effects change colour gently. Nothing flashes quickly. Turning the light on or off, or moving its slider, ends the effect.</p>'
      +'<div class="dlgact"><button class="btn primary" id="fxDone" type="button">Done</button></div></div>';
    document.body.appendChild(wrap);
    const q=s=>wrap.querySelector(s);
    q('#fxDone').onclick=close; wrap.addEventListener('click',e=>{ if(e.target===wrap) close(); });
    wrap.addEventListener('keydown',e=>{ if(e.key==='Escape'){ e.stopPropagation(); close(); } });
    const opts=()=>({speed:+q('#fxSpd').value,bri:+q('#fxBri').value});
    wrap.querySelectorAll('.fxp').forEach(b=>b.onclick=async()=>{ const id=curId; close(); await start(id,Object.assign({k:b.dataset.k},opts())); });
    wrap.querySelectorAll('[data-c]').forEach(i=>i.oninput=()=>{ custom.colors[+i.dataset.c]=i.value; });
    wrap.querySelectorAll('[data-u]').forEach(i=>i.onchange=()=>{ custom.use[+i.dataset.u]=i.checked; });
    q('#fxSty').onchange=e=>{ custom.style=e.target.value; };
    q('#fxGo').onclick=async()=>{ const id=curId, cols=custom.colors.filter((c,i)=>custom.use[i]||i<2); close(); await start(id,Object.assign({k:'custom',colors:cols,style:custom.style},opts())); };
    q('#fxStop').onclick=async()=>{ const id=curId; close(); await stop(id); };
  }
  function close(){ if(wrap) wrap.hidden=true; if(last&&last.isConnected) last.focus(); }
  window.__fxOpen=function(id){
    const d=state.find(x=>x.id===id); if(!d) return; if(!wrap) build(); curId=id; last=document.activeElement;
    wrap.querySelector('#fxL').textContent=d.name;
    const e=eff(d); wrap.querySelector('#fxNow').hidden=!e; wrap.querySelector('#fxNowT').textContent=e?'Running now: '+F.nameOf(e):'';
    wrap.querySelector('#fxSty').value=custom.style;
    wrap.hidden=false; const f=wrap.querySelector('.fxp'); if(f) f.focus();
  };
})();
