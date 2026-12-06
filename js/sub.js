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
  const title = $('#findTitle'), text = $('#findText');
  if (title) {
    const show = q => { title.innerHTML = q ? '<b>' + q + '</b> 지역의 두봄 에스테틱' : '전국 200여 곳의 에스테틱이<br>두봄과 함께하고 있습니다'; text.textContent = q ? q + ' 지역 파트너 에스테틱 목록을 준비하고 있습니다. 문의해 주시면 가장 가까운 두봄 에스테틱을 바로 안내해 드립니다.' : '파트너 에스테틱 목록은 곧 이곳에서 지역별로 보실 수 있습니다. 지금은 문의해 주시면 가장 가까운 두봄 에스테틱을 바로 안내해 드립니다.'; };
    $$('#regionChips button').forEach(b => b.addEventListener('click', () => { $$('#regionChips button').forEach(x => x.classList.toggle('on', x === b)); show(b.textContent === '전체' ? '' : b.textContent); }));
    $('#findForm').addEventListener('submit', e => { e.preventDefault(); show($('#findQ').value.trim()); });
    $('#nearBtn').addEventListener('click', () => show('내 주변'));
  }
})();
