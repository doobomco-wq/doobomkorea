(() => {
  /* DOOBOM background music: off by default, visitor turns it on */
  const KEY='doobomBgm', TKEY='doobomBgmT', EN=document.documentElement.lang==='en', SRC=new URL('../audio/doobom_bgm.mp3',document.currentScript.src).href;
  const btn=document.createElement('button');
  btn.className='bgm'; btn.type='button';
  btn.innerHTML='<span class="eq"><i></i><i></i><i></i><i></i></span><span class="tx">MUSIC <b>OFF</b></span>';
  btn.setAttribute('aria-label',EN?'Turn music on':'배경음악 켜기'); document.body.appendChild(btn);
  const a=new Audio(SRC); a.loop=true; a.preload='none'; a.volume=0;
  let fadeT;
  const fade=(to,done)=>{ clearInterval(fadeT); fadeT=setInterval(()=>{ const v=a.volume+(to>a.volume?0.02:-0.03); if((to>a.volume&&v>=to)||(to<=a.volume&&v<=to)){a.volume=Math.max(0,Math.min(1,to)); clearInterval(fadeT); done&&done();} else a.volume=Math.max(0,Math.min(1,v)); },60); };
  const set=on=>{ btn.classList.toggle('on',on); btn.querySelector('b').textContent=on?'ON':'OFF'; btn.setAttribute('aria-label',on?(EN?'Turn music off':'배경음악 끄기'):(EN?'Turn music on':'배경음악 켜기')); };
  const play=()=>{ const t=+sessionStorage.getItem(TKEY)||0; if(t&&!a.currentTime){ try{a.currentTime=t;}catch(e){} } a.play().then(()=>{fade(.32); set(true); localStorage.setItem(KEY,'on');}).catch(()=>set(false)); };
  const stop=()=>{ fade(0,()=>a.pause()); set(false); localStorage.setItem(KEY,'off'); };
  btn.addEventListener('click',()=> btn.classList.contains('on')?stop():play());
  addEventListener('pagehide',()=>{ if(!a.paused) sessionStorage.setItem(TKEY,a.currentTime); });
  /* if the visitor turned music on before, resume on their first touch of the next page */
  if(localStorage.getItem(KEY)==='on'){ const once=()=>{ removeEventListener('pointerdown',once,true); removeEventListener('keydown',once,true); if(!btn.classList.contains('on')) play(); }; addEventListener('pointerdown',once,true); addEventListener('keydown',once,true); }
})();
