(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const hd = $('#hd');
  const onScroll = () => hd && hd.classList.toggle('solid', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const b = $('#burger'); if (b) b.addEventListener('click', () => document.body.classList.toggle('open'));
  $$('.mnav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('open')));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: .06 });
  $$('.rv').forEach(el => io.observe(el));

  // menu underline stays on the current page's menu
  const pg = (location.pathname.split('/').pop() || '').replace('.html','');
  const pageKey = { brand:'BRAND', cosmetics:'SOLUTION', devices:'SOLUTION', programs:'SOLUTION', academy:'ACADEMY', partner:'PARTNER' }[pg];
  if (pageKey) $$('.gnb > li').forEach(li => li.classList.toggle('on', (li.querySelector('a.top')?.textContent || '').trim() === pageKey));
  // tabs highlight
  const tabs = $$('.tabs a[href^="#"]');
  if (tabs.length) {
    const secs = tabs.map(a => $(a.getAttribute('href'))).filter(Boolean);
    const upd = () => { let cur = secs[0]; secs.forEach(s => { if (s.getBoundingClientRect().top < 200) cur = s; }); tabs.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur.id)); };
    addEventListener('scroll', upd, { passive: true }); upd();
  }
})();
