
/* ---- 9.1: what to wear ---- */
(function(){
  const RAIN=c=>(c>=51&&c<=67)||(c>=80&&c<=82)||c>=95, SNOW=c=>(c>=71&&c<=77)||c===85||c===86, ICE=c=>c===56||c===57||c===66||c===67;
  function wear(w,d){
    if(!w||typeof w.feels!=='number') return null;
    const f=w.feels, items=[], wx=[], code=w.code, pop=d?d.pop:0, wind=w.wind||0;
    let head;
    if(f<=-25){ head='Dangerously cold'; items.push('Insulated parka','Balaclava or neck warmer','Mitts','Long underwear','Insulated winter boots'); }
    else if(f<=-15){ head='Very cold'; items.push('Heavy parka','Toque','Mitts','Scarf','Insulated winter boots'); }
    else if(f<=-5){ head='Cold'; items.push('Winter coat','Toque','Gloves','Scarf'); }
    else if(f<=2){ head='Chilly, bundle up'; items.push('Warm coat','Toque','Gloves'); }
    else if(f<=8){ head='Cool'; items.push('Jacket','Sweater'); }
    else if(f<=14){ head='Mild'; items.push('Light jacket or hoodie'); }
    else if(f<=20){ head='Comfortable'; items.push('Long sleeves','Light layer for later'); }
    else if(f<=26){ head='Warm'; items.push('T-shirt','Light pants or shorts'); }
    else if(f<=32){ head='Hot'; items.push('Light, loose clothes','Ball cap or sun hat','Sunscreen'); }
    else { head='Very hot'; items.push('Light, loose clothes','Ball cap or sun hat','Sunscreen','Water bottle'); }
    const notes=[];
    if(SNOW(code)){ const bi=items.indexOf('Insulated winter boots'); if(bi>=0) items[bi]='Insulated waterproof winter boots'; else items.push('Waterproof boots'); wx.push('waterproof boots'); notes.push('Snow is falling'); }
    else if(ICE(code)){ items.push('Boots with good grip'); wx.push('grippy boots'); notes.push('Freezing rain makes things icy'); }
    else if(RAIN(code)||pop>=60){ items.push('Rain jacket','Umbrella'); wx.push('rain jacket','umbrella'); if(f<=14) items.push('Rubber boots'); notes.push(RAIN(code)?'It is raining':'Rain is likely today'); }
    else if(pop>=35){ items.push('Umbrella in your bag'); wx.push('umbrella'); notes.push('Some chance of rain'); }
    if(wind>=35&&f<=20){ items.push('Windproof outer layer'); notes.push('Strong wind'); }
    if(code===45||code===48) notes.push('Foggy, so wear something bright if you’re out walking');
    if(d&&d.hi-d.lo>=12&&f<=26) { items.push('Layers you can take off'); notes.push('The day swings '+Math.round(d.hi-d.lo)+' degrees'); }
    if(items.includes('Rain jacket')){ ['Jacket','Light jacket or hoodie','Windproof outer layer'].forEach(x=>{ const i=items.indexOf(x); if(i>=0) items.splice(i,1); }); if(f>14&&f<=20&&!items.includes('Long sleeves')) items.unshift('Long sleeves'); }
    return {head, items:[...new Set(items)], wx, note:notes.join('. ')};
  }
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  window.__wear=wear;
  window.__wearChip=function(w){
    window.__wxNow=w;
    const el=document.getElementById('wxWear'); if(!el) return;
    const r=wear(w,null); if(!r){ el.textContent=''; el.hidden=true; return; }
    el.hidden=false; el.textContent='Wear: '+[r.items[0].toLowerCase()].concat(r.wx.slice(0,2)).filter((x,i,a)=>a.indexOf(x)===i).join(', '); el.title='What to wear: '+r.items.join(', ');
  };
  window.__wearCard=function(w,d){
    const r=wear(w,d); if(!r) return '';
    return '<div class="skywear" role="group" aria-label="What to wear"><p class="swh"><b>What to wear</b><span>'+esc(r.head)+(w?' · feels like '+Math.round(w.feels)+'°':'')+'</span></p><ul>'+r.items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>'+(r.note?'<p class="sub">'+esc(r.note)+'.</p>':'')+'</div>';
  };
})();
