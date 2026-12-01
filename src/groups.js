
/* ---- 9.3: light groups ---- */
(function(){
  const fadeOn=(d,on)=>(d&&d.on!==on&&settings.fadeSecs>0)?{on,fade:settings.fadeSecs}:{on};
  window.__fadeOn=fadeOn;
  /* turning a room or group on can start the shared auto-off timer; turning it off clears any timer */
  window.__grpOnPatch=(d,on)=>{ const p=fadeOn(d,on), m=+settings.roomTimer||0; if(on&&m>0){ p.offAt=Date.now()+m*60000; p.offIn=m; } else if(!on){ p.offAt=null; p.offIn=0; } return p; };
  document.addEventListener('change',e=>{ const t=e.target; if(t&&t.classList&&t.classList.contains('tmrsel')) document.querySelectorAll('.tmrsel').forEach(o=>{ if(o!==t) o.value=t.value; }); });
  const gl=d=>Array.isArray(d.groups)?d.groups:[];
  const names=()=>{ const s=new Set(); state.forEach(d=>gl(d).forEach(g=>s.add(g))); return [...s].sort((a,b)=>a.localeCompare(b)); };
  const members=g=>state.filter(d=>gl(d).includes(g));
  let wrap=null, curId=null, last=null;
  function build(){
    wrap=document.createElement('div'); wrap.id='grpDlg'; wrap.className='dlgwrap'; wrap.hidden=true;
    wrap.innerHTML='<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="grpT"><h3 id="grpT">Groups</h3><p class="sub" id="grpL"></p>'
      +'<div id="grpList" class="grplist"></div>'
      +'<div id="grpNew" hidden><label for="grpName" class="grplab">Group name</label><input id="grpName" class="in" maxlength="24" autocomplete="off" placeholder="For example, Lounge"><p class="sub" id="grpErr" role="alert"></p>'
      +'<div class="dlgact"><button class="btn" id="grpBack" type="button">Cancel</button><button class="btn primary" id="grpSave" type="button">Save</button></div></div>'
      +'<div class="dlgact" id="grpActs"><button class="btn" id="grpAdd" type="button">Add</button><button class="btn primary" id="grpDone" type="button">Done</button></div></div>';
    document.body.appendChild(wrap);
    wrap.addEventListener('mousedown',e=>{ if(e.target===wrap) close(); });
    wrap.addEventListener('keydown',e=>{ if(e.key==='Escape'){ e.stopPropagation(); close(); } if(e.key==='Enter'&&e.target.id==='grpName'){ e.preventDefault(); saveGrp(); } });
    wrap.querySelector('#grpDone').onclick=close;
    wrap.querySelector('#grpAdd').onclick=()=>showNew(true);
    wrap.querySelector('#grpBack').onclick=()=>showNew(false);
    wrap.querySelector('#grpSave').onclick=saveGrp;
  }
  function showNew(on){
    wrap.querySelector('#grpNew').hidden=!on; wrap.querySelector('#grpActs').hidden=on; wrap.querySelector('#grpList').hidden=on;
    const i=wrap.querySelector('#grpName'); i.value=''; wrap.querySelector('#grpErr').textContent='';
    if(on) i.focus(); else wrap.querySelector('#grpAdd').focus();
  }
  function list(){
    const box=wrap.querySelector('#grpList'), d=state.find(x=>x.id===curId); box.textContent='';
    if(!d) return; const all=names();
    if(!all.length){ const p=document.createElement('p'); p.className='sub'; p.textContent='No groups yet. Choose Add to make one.'; box.appendChild(p); return; }
    all.forEach(g=>{
      const row=document.createElement('div'); row.className='grprow';
      const b=document.createElement('button'); b.type='button'; b.className='chip'; const inG=gl(d).includes(g);
      b.setAttribute('aria-pressed',String(inG)); b.textContent=g+' · '+members(g).length+(members(g).length===1?' light':' lights'); b.title=inG?'Take this light out of '+g:'Put this light in '+g;
      b.onclick=async()=>{ const cur=state.find(x=>x.id===curId); const a=gl(cur); await update(curId,{groups:a.includes(g)?a.filter(x=>x!==g):[...a,g]}); list(); };
      const x=document.createElement('button'); x.type='button'; x.className='grpx'; x.textContent='Delete'; x.setAttribute('aria-label','Delete the group '+g);
      let armed=0; x.onclick=async()=>{ if(!armed){ armed=1; x.textContent='Sure?'; setTimeout(()=>{ armed=0; if(x.isConnected) x.textContent='Delete'; },3000); return; }
        await Promise.all(members(g).map(m=>update(m.id,{groups:gl(m).filter(y=>y!==g)}))); list(); toast('Deleted the group '+g+'. The lights are untouched.'); };
      row.append(b,x); box.appendChild(row);
    });
  }
  async function saveGrp(){
    const i=wrap.querySelector('#grpName'), err=wrap.querySelector('#grpErr'), n=i.value.replace(/\s+/g,' ').trim();
    if(!n){ err.textContent='Type a name for the group.'; i.focus(); return; }
    const have=names().find(g=>g.toLowerCase()===n.toLowerCase()), name=have||n, d=state.find(x=>x.id===curId); if(!d) return close();
    if(!gl(d).includes(name)) await update(curId,{groups:[...gl(d),name]});
    showNew(false); list(); toast(d.name+' is in the group '+name+'.');
  }
  function open(id){
    if(!wrap) build(); const d=state.find(x=>x.id===id); if(!d) return; curId=id; last=document.activeElement;
    wrap.querySelector('#grpL').textContent=d.name; showNew(false); list(); wrap.hidden=false; wrap.querySelector('#grpAdd').focus();
  }
  function close(){ if(wrap) wrap.hidden=true; if(last&&last.isConnected) last.focus(); }
  window.__grpOpen=open;
  window.__grpCard=function(el,d){
    const b=el.querySelector('.grpbtn'); if(!b) return; const g=gl(d);
    b.textContent=g.length?'Group: '+g.join(', '):'Group'; b.title=g.length?'Change the groups for '+d.name:'Add '+d.name+' to a group'; b.setAttribute('aria-label',(g.length?'Change groups for ':'Add to a group: ')+d.name);
  };
  async function toggle(g){
    const ds=members(g).filter(d=>d.online!==false); if(!ds.length) return; const on=!ds.every(d=>d.on);
    await Promise.all(ds.map(d=>adapter.set(d.id,window.__grpOnPatch(d,on))));
    state=await adapter.list(); save(); render(); chime(on); log((on?'Turned on':'Turned off')+' the group '+g+(on&&settings.roomTimer>0?', off in '+settings.roomTimer+' min':''));
  }
  window.__grpStrip=function(){
    const box=document.getElementById('groupStrip'); if(!box) return; const all=names(); const tr=document.getElementById('grpTmrRow'); if(tr){ tr.hidden=!all.length; const sel=document.getElementById('grpTimer'); if(sel&&sel.value!==String(settings.roomTimer||0)) sel.value=String(settings.roomTimer||0); } const tl=gn=>{ const at=Math.max(0,...members(gn).filter(d=>d.on&&d.offAt).map(d=>d.offAt)); return at>Date.now()?at:0; }; const tmin=gn=>{ const at=tl(gn); return at?Math.max(1,Math.ceil((at-Date.now())/60000)):0; };
    const sig=JSON.stringify(all.map(g=>[g,tmin(g),members(g).map(d=>d.id+(d.on?1:0)+(d.online===false?'x':''))]));
    if(box.dataset.sig===sig) return; box.dataset.sig=sig; box.textContent=''; box.hidden=!all.length; if(!all.length) return;
    all.forEach(g=>{ const ms=members(g), live=ms.filter(d=>d.online!==false), on=live.filter(d=>d.on).length;
      const b=document.createElement('button'); b.type='button'; b.className='chip gchip'; b.setAttribute('aria-pressed',String(on>0)); b.disabled=!live.length;
      b.textContent=g+' · '+on+'/'+ms.length+(tmin(g)?' · off in '+tmin(g)+' min':''); b.title=(on===live.length?'Turn off ':'Turn on ')+'every light in '+g; b.onclick=()=>toggle(g); box.appendChild(b); });
  };
})();
document.addEventListener('click',e=>{ if(e.target&&e.target.id==='sBootTry'&&window.__bootTry) window.__bootTry(); });
