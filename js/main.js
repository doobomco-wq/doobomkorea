(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* header */
  const hd = $('#hd');
  const onScroll = () => hd.classList.toggle('solid', scrollY > 40 || innerWidth <= 900);
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  $('#burger').addEventListener('click', () => document.body.classList.toggle('open'));
  $$('.mnav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('open')));

  /* bean film: grow once, rest on the bloom, start again */
  const v = $('#bean'), fill = $('#growFill'), steps = $$('#growSteps li');
  if (v) {
    const poster = $('.hero .poster');
    v.addEventListener('playing', () => poster && (poster.style.opacity = 0));
    const place = () => steps.forEach((li, i) => li.style.left = (i / (steps.length - 1) * 100) + '%');
    v.addEventListener('loadedmetadata', place); place();
    const tick = () => {
      if (v.duration) {
        const ts = steps.map(li => +li.dataset.t), n = ts.length - 1, ct = v.currentTime; let k = 0; while (k < n && ct >= ts[k + 1]) k++; const seg = k < n ? clamp((ct - ts[k]) / (ts[k + 1] - ts[k])) : clamp((ct - ts[n]) / Math.max(.1, v.duration - ts[n])); const p = k < n ? (k + seg) / n : 1;
        fill.style.width = (p * 100) + '%';
        steps.forEach(li => li.classList.toggle('on', v.currentTime >= +li.dataset.t - 0.05));
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    v.addEventListener('ended', () => setTimeout(() => { v.currentTime = 0; v.play().catch(() => {}); }, 1500));
    v.play().catch(() => {});
  }


  /* menu underline follows the section you are reading */
  const navLis = $$('.gnb > li'), navKey = li => (li.querySelector('a.top')?.textContent || '').trim();
  const secMap = { 'partner-intro':'PARTNER', concerns:'PARTNER', why:'BRAND', global:'BRAND', finder:'PARTNER', ai:'ACADEMY', story:'BRAND', products:'SOLUTION', devices:'SOLUTION', programs:'SOLUTION', academy:'ACADEMY', cafe:'PARTNER', contact:'' };
  const allSecs = $$('main section, body > section').filter((s, i, a) => a.indexOf(s) === i && !s.parentElement.closest('section'));
  const spy = () => {
    let key = '', last = '';
    for (const s of allSecs) { if (s.id in secMap) last = secMap[s.id]; if (s.getBoundingClientRect().top < innerHeight * 0.35) key = s.id in secMap ? secMap[s.id] : (s.classList.contains('hero') ? '' : last); else break; }
    navLis.forEach(li => li.classList.toggle('on', !!key && navKey(li) === key));
  };
  addEventListener('scroll', spy, { passive: true }); addEventListener('resize', spy); spy();

  /* reveal */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: .06 });
  $$('.rv').forEach(el => io.observe(el));

  /* counters */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, t0 = performance.now();
    const step = t => { const k = 1 - Math.pow(1 - clamp((t - t0) / 1600), 3); el.textContent = Math.round(to * k); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); cio.unobserve(el);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* contact topic shortcuts */
  $$('[data-topic]').forEach(a => a.addEventListener('click', () => { const r = $(`#form input[value="${a.dataset.topic}"]`); if (r) r.checked = true; }));

  /* finder */
  const title = $('#findTitle'), text = $('#findText');
  const show = q => {
    title.innerHTML = q ? `<b>${q}</b> 지역의 두봄 에스테틱` : '전국 200여 곳의 에스테틱이<br>두봄과 함께하고 있습니다';
    text.textContent = q ? `${q} 지역 파트너 에스테틱 목록을 준비하고 있습니다. 문의해 주시면 가장 가까운 두봄 에스테틱을 바로 안내해 드립니다.` : '파트너 에스테틱 목록은 곧 이곳에서 지역별로 보실 수 있습니다. 지금은 문의해 주시면 가장 가까운 두봄 에스테틱을 바로 안내해 드립니다.';
  };
  $$('#regionChips button').forEach(b => b.addEventListener('click', () => { $$('#regionChips button').forEach(x => x.classList.toggle('on', x === b)); show(b.textContent === '전체' ? '' : b.textContent); }));
  $('#findForm').addEventListener('submit', e => { e.preventDefault(); const q = $('#findQ').value.trim(); show(q); });
  $('#nearBtn').addEventListener('click', () => show('내 주변'));

  /* form → opens a filled-in e-mail to 두봄 */
  const toast = $('#toast');
  const say = m => { toast.textContent = m; toast.classList.add('on'); setTimeout(() => toast.classList.remove('on'), 2800); };
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const t = $('#form input[name=t]:checked').value, n = $('#f1').value.trim(), p = $('#f2').value.trim(), s = $('#f3').value.trim(), m = $('#f4').value.trim();
    if (!n || !p) return say('이름과 연락처를 입력해 주세요.');
    if (!$('#agree').checked) return say('개인정보 수집 · 이용에 동의해 주세요.');
    const body = `상담 분야: ${t}\n이름: ${n}\n연락처: ${p}\n샵 이름 · 지역: ${s}\n문의 내용: ${m}`;
    location.href = `mailto:doobom.co@gmail.com?subject=${encodeURIComponent('[홈페이지 상담 신청] ' + t + ' · ' + n)}&body=${encodeURIComponent(body)}`;
    say('메일 앱에서 보내기를 눌러 주시면 접수됩니다.');
  });
})();
