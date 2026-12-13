(() => {
  const p=document.querySelector('#voices .vphone'); if(!p) return;
  const s=[...p.querySelectorAll('.vs')], d=[...p.querySelectorAll('.vdots button')], c=[];
  let i=0, t=null, hold=false;
  const go=n=>{i=(n+s.length)%s.length; s.forEach((e,k)=>e.classList.toggle('on',k===i)); d.forEach((e,k)=>e.classList.toggle('on',k===i)); c.forEach((e,k)=>e.classList.toggle('on',k===i));};
  const run=()=>{clearInterval(t); t=setInterval(()=>{if(!hold&&!document.hidden) go(i+1);},4200);};
  d.forEach((b,k)=>b.addEventListener('click',()=>{go(k);run();}));
  c.forEach((e,k)=>{e.addEventListener('mouseenter',()=>{go(k);hold=true;}); e.addEventListener('mouseleave',()=>{hold=false;run();});});
  p.addEventListener('mouseenter',()=>hold=true); p.addEventListener('mouseleave',()=>hold=false);
  go(0); run();
})();
