/* Kindlewick 10 "Hearth": cozy illustrations for empty states */
(function(){
const A={
candle:'<svg viewBox="0 0 96 96" class="art"><ellipse cx="48" cy="84" rx="26" ry="5" class="a-sh"/><rect x="38" y="46" width="20" height="36" rx="5" class="a-wax"/><path d="M38 56c4 4 8-2 12 1s6 0 8-1v-5H38z" class="a-drip"/><path d="M48 44v-6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M48 12c2 7 9 11 9 19a9 9 0 0 1-18 0c0-4 2-6 4-8 .4 2 1.6 3.4 3.4 3.6C45 21 46 16 48 12z" class="a-fl"/><path d="M45 31a3 3 0 0 0 6 0c0-2-1.4-2.8-3-4.4-1.6 1.6-3 2.4-3 4.4z" class="a-core"/><circle cx="48" cy="30" r="26" class="a-glow"/></svg>',
moon:'<svg viewBox="0 0 96 96" class="art"><circle cx="48" cy="48" r="34" class="a-glow"/><path d="M68 58A26 26 0 0 1 38 22a26 26 0 1 0 30 36z" class="a-fl"/><path d="M70 20v10M65 25h10M24 70v6M21 73h6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
mug:'<svg viewBox="0 0 96 96" class="art"><ellipse cx="46" cy="82" rx="30" ry="5" class="a-sh"/><path d="M22 40h44v22a16 16 0 0 1-16 16H38A16 16 0 0 1 22 62z" class="a-wax"/><path d="M66 46h6a8 8 0 0 1 0 16h-8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M34 30c-4-5 4-8 0-14M46 30c-4-5 4-8 0-14M58 30c-4-5 4-8 0-14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" opacity=".6"/><path d="M33 52c3 3 6 3 9 0" fill="none" class="a-line"/></svg>',
plant:'<svg viewBox="0 0 96 96" class="art"><ellipse cx="48" cy="86" rx="22" ry="4" class="a-sh"/><path d="M30 62h36l-4 22H34z" class="a-wax"/><path d="M48 62V40" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M48 50c-14 0-18-12-16-22 12 0 18 8 16 22z" class="a-fl"/><path d="M48 44c12 0 18-10 16-20-12 0-18 8-16 20z" class="a-core"/></svg>',
mail:'<svg viewBox="0 0 96 96" class="art"><ellipse cx="48" cy="82" rx="30" ry="4" class="a-sh"/><rect x="16" y="28" width="64" height="46" rx="9" class="a-wax"/><path d="M18 34l30 22 30-22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="74" cy="26" r="7" class="a-fl"/></svg>',
clock:'<svg viewBox="0 0 96 96" class="art"><ellipse cx="48" cy="86" rx="24" ry="4" class="a-sh"/><circle cx="48" cy="46" r="30" class="a-wax"/><circle cx="48" cy="46" r="30" fill="none" stroke="currentColor" stroke-width="3"/><path d="M48 28v18l12 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 16l-8 8M70 16l8 8" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>',
coin:'<svg viewBox="0 0 96 96" class="art"><ellipse cx="48" cy="86" rx="28" ry="4" class="a-sh"/><path d="M26 44h44v26a14 14 0 0 1-14 14H40a14 14 0 0 1-14-14z" class="a-wax"/><rect x="22" y="34" width="52" height="12" rx="6" class="a-fl"/><circle cx="48" cy="22" r="9" class="a-core"/><path d="M48 18v8M45 22h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
camera:'<svg viewBox="0 0 96 96" class="art"><ellipse cx="48" cy="84" rx="28" ry="4" class="a-sh"/><rect x="16" y="30" width="64" height="44" rx="12" class="a-wax"/><circle cx="48" cy="52" r="14" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="48" cy="52" r="6" class="a-fl"/><path d="M34 30l4-8h20l4 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>'
};
/* [text starts with, art, new wording] */
const M=[
['No lights match','candle','Nothing matches that. Try another word or filter.'],
['No groups yet','candle','No groups yet. Tap Add to bundle some lights.'],
['No lights yet','candle','No lights yet. Scan for devices to find yours.'],
['No lights.','candle','No lights yet. Scan for devices on the Devices page.'],
['No cameras','camera','No cameras yet. Scan for devices on the Devices page.'],
['No saved scenes','moon','No scenes yet. Set your lights the way you like, then save them as a scene.'],
['No automations yet','plant','No automations yet. Pick an idea below or build your own.'],
['No timers yet','clock','No timers running. Start a quick one above or set your own.'],
['All clear','mug','All quiet. Nothing needs you right now.'],
['No expenses in this month','coin','No spending yet this month. Add your first expense above.'],
['No bills yet','coin','No bills yet. Add rent, power or internet and we’ll nudge you before they’re due.'],
['No channels yet','mail','No channels yet. Add one below.'],
['No new videos','moon','No new videos yet today.'],
['No power outages','mug','No power outages on record. Nice and steady.'],
['No outages recorded','mug','No power outages on record. Nice and steady.'],
['Nothing recorded yet','moon','Nothing here yet. Things you do and things that happen will show up as they come.'],
['Nothing to show yet','moon','Nothing to show yet.']
];
function fix(el){
  if(!el||el.nodeType!==1||el.dataset.hth||el.closest('.hth-empty')) return;
  if(!/^(P|SPAN|DIV|LI)$/.test(el.tagName)||el.children.length>0) return;
  const t=(el.textContent||'').trim(); if(t.length<6||t.length>160) return;
  for(const m of M){ if(t.indexOf(m[0])===0){
    el.dataset.hth='1'; el.classList.add('hth-empty');
    el.innerHTML='<span class="hth-art">'+A[m[1]]+'</span><span class="hth-txt"></span>';
    el.lastChild.textContent=m[2]; return; } }
}
function scan(n){ if(n.nodeType!==1) return; fix(n); const k=n.querySelectorAll?n.querySelectorAll('p,span,div,li'):[]; for(let i=0;i<k.length;i++) fix(k[i]); }
function start(){ scan(document.body); new MutationObserver(ms=>{ for(const m of ms){ m.addedNodes.forEach(scan); if(m.type==='characterData'&&m.target.parentNode) { const p=m.target.parentNode; if(p.dataset) delete p.dataset.hth; fix(p);} } }).observe(document.body,{childList:true,subtree:true,characterData:true}); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
// Screen resolution: scales the whole UI for big displays and sharpens canvases
(function(){
const ST={'1080':1,'1440':1.333,'2160':2,'4320':4};
function mode(){ try{ return (typeof settings!=='undefined'&&settings.res)||'auto'; }catch(e){ return 'auto'; } }
function factor(){ const m=mode(); if(ST[m]) return ST[m]; const w=innerWidth; return w>=2400? Math.min(4,Math.round(w/1920*4)/4) : 1; }
function apply(){ const f=factor(), r=document.documentElement; r.style.zoom=f===1?'':String(f); r.dataset.res=mode(); window.__dpr=Math.min(4,Math.max(1,(devicePixelRatio||1)*f)); }
window.__resApply=apply;
addEventListener('resize',apply); document.addEventListener('change',e=>{ if(e.target&&e.target.id==='sRes') setTimeout(()=>{apply(); addEventListener&&dispatchEvent(new Event('resize'));},60); });
setInterval(()=>{ if(document.documentElement.dataset.res!==mode()) apply(); },1000);
apply();
})();
