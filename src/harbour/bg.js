
  /* Harbour 11: ten new backgrounds */
  const hbI=(el,n,f)=>{ for(let i=0;i<n;i++){ const s=document.createElement('i'); s.style.cssText=f(i); el.appendChild(s); } };
  Object.assign(css,{
    tides:el=>{ el.className='bgx-tides'; el.innerHTML='<i></i><i></i>'; },
    beam:el=>{ el.className='bgx-beam'; },
    curtain:el=>{ el.className='bgx-curtain'; el.innerHTML='<i></i><i></i><i></i>'; },
    seaglass:el=>{ el.className='bgx-seaglass'; const C=['#7fd1c7','#9cc9e8','#b7e4c7','#cfe3dc','#8fb9a8']; hbI(el,12,i=>{ const z=rnd(40,120); return 'left:'+rnd(0,92).toFixed(0)+'%;top:'+rnd(0,88).toFixed(0)+'%;width:'+z.toFixed(0)+'px;height:'+(z*rnd(.6,1)).toFixed(0)+'px;background:'+C[i%C.length]+';animation-delay:-'+rnd(0,20).toFixed(0)+'s'; }); },
    maple:el=>{ el.className='bgx-maple'; hbI(el,18,()=>'left:'+rnd(-5,95).toFixed(0)+'%;animation-duration:'+rnd(12,24).toFixed(0)+'s;animation-delay:-'+rnd(0,24).toFixed(0)+'s;transform:scale('+rnd(.6,1.3).toFixed(2)+')'); },
    rainwin:el=>{ el.className='bgx-rainwin'; hbI(el,40,()=>'left:'+rnd(0,100).toFixed(1)+'%;height:'+rnd(10,26).toFixed(0)+'px;animation-duration:'+rnd(6,14).toFixed(1)+'s;animation-delay:-'+rnd(0,14).toFixed(1)+'s'); },
    frost:el=>{ el.className='bgx-frost'; hbI(el,22,()=>'left:'+rnd(0,96).toFixed(0)+'%;top:'+rnd(0,92).toFixed(0)+'%;animation-delay:-'+rnd(0,5).toFixed(1)+'s;transform:scale('+rnd(.5,1.4).toFixed(2)+')'); },
    globe:el=>{ el.className='bgx-globe'; hbI(el,60,()=>'left:'+rnd(25,75).toFixed(1)+'%;top:'+rnd(15,85).toFixed(1)+'%;animation-duration:'+rnd(6,12).toFixed(1)+'s;animation-delay:-'+rnd(0,12).toFixed(1)+'s'); },
    harbour:el=>{ el.className='bgx-harbour'; el.innerHTML='<b></b>'; hbI(el,26,()=>'left:'+rnd(2,98).toFixed(1)+'%;bottom:'+rnd(6,24).toFixed(0)+'%;animation-delay:-'+rnd(0,4).toFixed(1)+'s'); },
    fire:el=>{ el.className='bgx-fire'; hbI(el,30,()=>'left:'+rnd(30,70).toFixed(1)+'%;--dx:'+rnd(-80,80).toFixed(0)+'px;animation-duration:'+rnd(4,9).toFixed(1)+'s;animation-delay:-'+rnd(0,9).toFixed(1)+'s'); }
  });
