(() => {
  /* DOOBOM partner finder: 총판 (large) + 두봄 전문점 (small) */
  const SHOPS=[{"t":"tp","n":"루피하임","g":"대구 · 경북","a":"경북 포항시 북구","la":36.07,"lo":129.37},{"t":"tp","n":"퀸비에스테틱 광장점","g":"서울","a":"서울 광진구","la":37.5473,"lo":127.1035},{"t":"tp","n":"뷰엘스파","g":"충청","a":"충북 청주시 청원구","la":36.715,"lo":127.43},{"t":"tp","n":"더고은피부","g":"부산","a":"부산 동래구","la":35.205,"lo":129.083},{"t":"tp","n":"위드비비드 뷰티 아카데미","g":"광주 · 전라","a":"광주 남구","la":35.13,"lo":126.91},{"t":"tp","n":"퓨어스킨케어","g":"부산","a":"부산 북구","la":35.21,"lo":129.005},{"t":"tp","n":"예담에스테틱 김포점","g":"경기","a":"경기 김포시","la":37.645,"lo":126.625},{"t":"tp","n":"리앤본","g":"경기","a":"경기 포천시","la":37.83,"lo":127.14},{"t":"dp","n":"김지영 피부관리실","g":"충청","a":"충북 충주시","la":36.97,"lo":127.93},{"t":"dp","n":"정윤뷰띠끄","g":"부산","a":"부산 동래구","la":35.207,"lo":129.086},{"t":"dp","n":"반한피부","g":"광주 · 전라","a":"전남 광양시","la":34.94,"lo":127.7},{"t":"dp","n":"에스테틱 단","g":"경남","a":"경남 양산시","la":35.4,"lo":129.17},{"t":"dp","n":"스킨베라에스테틱","g":"경남","a":"경남 진주시","la":35.18,"lo":128.09},{"t":"dp","n":"피부담다 에스테틱","g":"충청","a":"충북 청주시 상당구","la":36.63,"lo":127.49},{"t":"dp","n":"복스포츠 마사지","g":"부산","a":"부산 사상구","la":35.15,"lo":128.99},{"t":"dp","n":"쉼표크리닉","g":"울산","a":"울산 울주군","la":35.57,"lo":129.24},{"t":"dp","n":"에밀리 에스테틱","g":"충청","a":"충남 천안시 동남구","la":36.8,"lo":127.15},{"t":"dp","n":"유엔힐링스킨케어","g":"충청","a":"충북 청주시 흥덕구","la":36.63,"lo":127.44},{"t":"dp","n":"황후피부관리실","g":"울산","a":"울산 중구","la":35.57,"lo":129.32},{"t":"dp","n":"란 스킨아트","g":"경기","a":"경기 수원시 장안구","la":37.3,"lo":127.01},{"t":"dp","n":"글로시유","g":"경기","a":"경기 화성시","la":37.2,"lo":127.1},{"t":"dp","n":"도트인뷰티","g":"울산","a":"울산 울주군","la":35.573,"lo":129.246},{"t":"dp","n":"열린스킨케어","g":"광주 · 전라","a":"전북 익산시","la":35.96,"lo":126.97},{"t":"dp","n":"온뷰티","g":"부산","a":"부산 해운대구","la":35.17,"lo":129.13},{"t":"dp","n":"동안피부미인","g":"광주 · 전라","a":"전남 광양시","la":34.96,"lo":127.69},{"t":"dp","n":"신미준 스킨케어","g":"서울","a":"서울 광진구","la":37.545,"lo":127.07},{"t":"dp","n":"라비뉴에스테틱","g":"부산","a":"부산 동래구","la":35.2,"lo":129.08},{"t":"dp","n":"홍언니네쌀롱","g":"서울","a":"서울 강북구","la":37.63,"lo":127.02},{"t":"dp","n":"모모뷰티","g":"경남","a":"경남 양산시","la":35.335,"lo":129.03},{"t":"dp","n":"시크릿뷰티","g":"경기","a":"경기 안산시 단원구","la":37.33,"lo":126.81},{"t":"dp","n":"화스킨앤바디","g":"경기","a":"경기 수원시 권선구","la":37.26,"lo":127.03},{"t":"dp","n":"김포에르모아","g":"경기","a":"경기 김포시","la":37.645,"lo":126.627},{"t":"dp","n":"모은에스테틱 평택점","g":"경기","a":"경기 평택시","la":36.99,"lo":127.09},{"t":"dp","n":"강선뷰티동안연구소","g":"경남","a":"경남 진주시","la":35.17,"lo":128.12},{"t":"dp","n":"르결에스테틱","g":"충청","a":"충남 천안시 서북구","la":36.81,"lo":127.11},{"t":"dp","n":"황금손 피부 건강실","g":"대구 · 경북","a":"대구 달서구","la":35.83,"lo":128.54},{"t":"dp","n":"다감스킨앤슈가링왁싱","g":"울산","a":"울산 동구","la":35.5,"lo":129.42},{"t":"dp","n":"주원샵","g":"울산","a":"울산 남구","la":35.54,"lo":129.33},{"t":"dp","n":"휴 에스테틱","g":"울산","a":"울산 동구","la":35.502,"lo":129.418},{"t":"dp","n":"랩페이스 에스테틱","g":"서울","a":"서울 동작구","la":37.48,"lo":126.98},{"t":"dp","n":"김추자 피부샵","g":"서울","a":"서울 도봉구","la":37.66,"lo":127.04},{"t":"dp","n":"효정스킨","g":"울산","a":"울산 중구","la":35.56,"lo":129.28},{"t":"dp","n":"라봄뷰티","g":"광주 · 전라","a":"광주 광산구","la":35.14,"lo":126.79},{"t":"dp","n":"듀 스킨앤바디","g":"울산","a":"울산 중구","la":35.562,"lo":129.283},{"t":"dp","n":"화이트스킨케어","g":"부산","a":"부산 해운대구","la":35.17,"lo":129.16},{"t":"dp","n":"에스테틱 델솔","g":"부산","a":"부산 금정구","la":35.25,"lo":129.09},{"t":"dp","n":"차크란 에스테틱","g":"경남","a":"경남 진주시","la":35.19,"lo":128.06},{"t":"dp","n":"영에스테틱","g":"부산","a":"부산 남구","la":35.14,"lo":129.1},{"t":"dp","n":"에스테틱 가꿈","g":"경남","a":"경남 진주시","la":35.17,"lo":128.1},{"t":"dp","n":"더메이 에스테틱","g":"경남","a":"경남 진주시","la":35.17,"lo":128.2},{"t":"dp","n":"대단한몸매 도봉점","g":"서울","a":"서울 도봉구","la":37.67,"lo":127.05},{"t":"dp","n":"도봉휴코스메틱","g":"서울","a":"서울 도봉구","la":37.68,"lo":127.045},{"t":"dp","n":"최임선 맘스테라피","g":"대구 · 경북","a":"경북 포항시 남구","la":36.02,"lo":129.36},{"t":"dp","n":"봄에스테틱","g":"경남","a":"경남 진주시","la":35.172,"lo":128.07},{"t":"dp","n":"소울테라피","g":"대구 · 경북","a":"경북 포항시 남구","la":35.96,"lo":129.41},{"t":"dp","n":"서현진 피부관리","g":"대구 · 경북","a":"경북 포항시 북구","la":36.07,"lo":129.39},{"t":"dp","n":"보들뷰티","g":"대구 · 경북","a":"경북 포항시 북구","la":36.08,"lo":129.4},{"t":"dp","n":"다현피부","g":"부산","a":"부산 동구","la":35.12,"lo":129.04},{"t":"dp","n":"아로아뷰티","g":"부산","a":"부산 해운대구","la":35.172,"lo":129.17},{"t":"dp","n":"소현힐링테라피","g":"대구 · 경북","a":"경북 포항시 북구","la":36.072,"lo":129.372},{"t":"dp","n":"맑은스킨","g":"울산","a":"울산 북구","la":35.63,"lo":129.35},{"t":"dp","n":"고운뷰티","g":"서울","a":"서울 도봉구","la":37.672,"lo":127.042},{"t":"dp","n":"미라인스킨케어","g":"대구 · 경북","a":"경북 포항시 북구","la":36.04,"lo":129.36}];
  const EN=document.documentElement.lang==='en';
  const AR={"서울":"Seoul","경기":"Gyeonggi","충북":"Chungbuk","충남":"Chungnam","경북":"Gyeongbuk","경남":"Gyeongnam","전북":"Jeonbuk","전남":"Jeonnam","부산":"Busan","대구":"Daegu","광주":"Gwangju","울산":"Ulsan","포항시":"Pohang","청주시":"Cheongju","김포시":"Gimpo","포천시":"Pocheon","충주시":"Chungju","광양시":"Gwangyang","양산시":"Yangsan","진주시":"Jinju","천안시":"Cheonan","수원시":"Suwon","화성시":"Hwaseong","익산시":"Iksan","안산시":"Ansan","평택시":"Pyeongtaek","울주군":"Ulju-gun","북구":"Buk-gu","남구":"Nam-gu","동구":"Dong-gu","중구":"Jung-gu","광진구":"Gwangjin-gu","청원구":"Cheongwon-gu","동래구":"Dongnae-gu","상당구":"Sangdang-gu","사상구":"Sasang-gu","동남구":"Dongnam-gu","흥덕구":"Heungdeok-gu","장안구":"Jangan-gu","해운대구":"Haeundae-gu","강북구":"Gangbuk-gu","단원구":"Danwon-gu","권선구":"Gwonseon-gu","서북구":"Seobuk-gu","달서구":"Dalseo-gu","동작구":"Dongjak-gu","도봉구":"Dobong-gu","광산구":"Gwangsan-gu","금정구":"Geumjeong-gu"}, RG={"전체":"All","서울":"Seoul","경기":"Gyeonggi","충청":"Chungcheong","대구 · 경북":"Daegu · Gyeongbuk","부산":"Busan","울산":"Ulsan","경남":"Gyeongnam","광주 · 전라":"Gwangju · Jeolla"};
  const rg=g=>EN?(RG[g]||g):g, ar=a=>EN?a.split(' ').map(w=>AR[w]||w).reverse().join(', '):a;
  const ORDER=['서울','경기','충청','대구 · 경북','부산','울산','경남','광주 · 전라'];
  const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
  const root=$('#finder'); if(!root) return;
  const X=lo=>257.9+(lo-128.681)*65, Y=la=>265+(35.228-la)*80;
  const pins=$('#pins'), chips=$('#regionChips'), tpEl=$('#tpList'), dpEl=$('#dpList'), title=$('#findTitle'), cnt=$('#findCount');
  const NS='http://www.w3.org/2000/svg';
  const mk=(tag,at)=>{const e=document.createElementNS(NS,tag); for(const k in at) e.setAttribute(k,at[k]); return e;};
  // map pins: small 전문점 first, 총판 on top
  const pinOf=new Map();
  [...SHOPS].sort((a,b)=>a.t===b.t?0:(a.t==='dp'?-1:1)).forEach(s=>{
    const g=mk('g',{class:'pin '+s.t,transform:`translate(${X(s.lo).toFixed(1)} ${Y(s.la).toFixed(1)})`});
    if(s.t==='tp'){ g.appendChild(mk('circle',{class:'ring',r:11})); g.appendChild(mk('circle',{class:'dot',r:7})); }
    else g.appendChild(mk('circle',{class:'dot',r:3.6}));
    const tt=mk('title',{}); tt.textContent=(s.t==='tp'?(EN?'[Distributor] ':'[총판] '):'')+s.n+' · '+ar(s.a); g.appendChild(tt);
    g.addEventListener('click',()=>focus(s)); pins.appendChild(g); pinOf.set(s,g);
  });
  const map=s=>'https://map.naver.com/p/search/'+encodeURIComponent(s.n+' '+s.a.split(' ').slice(0,2).join(' '));
  const item=s=>s.t==='tp'
    ? `<a class="tp-card" href="${map(s)}" target="_blank" rel="noopener" data-n="${s.n}"><em>${EN?'Doobom Distributor':'두봄 총판'}</em><b>${s.n}</b><span>${ar(s.a)}${s.d!=null?(EN?' · approx. '+s.d+' km':' · 약 '+s.d+'km'):''}</span><i>${EN?'View map ↗':'지도 보기 ↗'}</i></a>`
    : `<a class="dp-item" href="${map(s)}" target="_blank" rel="noopener" data-n="${s.n}"><b>${s.n}</b><span>${ar(s.a)}${s.d!=null?(EN?' · approx. '+s.d+' km':' · 약 '+s.d+'km'):''}</span></a>`;
  const render=(list,label)=>{
    const tp=list.filter(s=>s.t==='tp'), dp=list.filter(s=>s.t==='dp');
    title.innerHTML=label;
    cnt.textContent=[tp.length?(EN?`${tp.length} distributors`:`총판 ${tp.length}곳`):'',dp.length?(EN?`${dp.length} partner shops`:`두봄 전문점 ${dp.length}곳`):''].filter(Boolean).join(' · ');
    tpEl.innerHTML=tp.map(item).join(''); dpEl.innerHTML=dp.length?'<p class="dp-h">'+(EN?'Doobom Partner Shops':'두봄 전문점')+'</p><div class="dp-grid">'+dp.map(item).join('')+'</div>':'';
    if(!list.length) dpEl.innerHTML='<p class="none">'+(EN?'No shops listed in this area yet. Send us an inquiry and we will guide you to the nearest Doobom esthetic.':'이 지역은 아직 안내할 곳이 없어요. 상담 신청을 남겨 주시면 가장 가까운 두봄 에스테틱을 안내해 드립니다.')+'</p>';
    const on=new Set(list); pinOf.forEach((g,s)=>g.classList.toggle('off',!on.has(s)));
    $('.fl-body',root).scrollTop=0;
  };
  const all=()=>render(SHOPS,EN?'Doobom across Korea: <b>distributors &amp; partner shops</b>':'전국의 두봄 <b>총판 · 전문점</b>');
  const focus=s=>{ setChip(s.g); render(SHOPS.filter(x=>x.g===s.g),EN?`Doobom esthetics in <b>${rg(s.g)}</b>`:`<b>${s.g}</b> 지역의 두봄 에스테틱`); const el=$(`[data-n="${CSS.escape(s.n)}"]`,root); if(el){ el.classList.add('hl'); el.scrollIntoView({block:'nearest',behavior:'smooth'}); setTimeout(()=>el.classList.remove('hl'),1800);} };
  // region chips
  const regs=['전체',...ORDER.filter(r=>SHOPS.some(s=>s.g===r))];
  chips.innerHTML=regs.map((r,i)=>`<button type="button" data-g="${r}" class="${i?'':'on'}">${rg(r)}</button>`).join('');
  const setChip=r=>$$('button',chips).forEach(b=>b.classList.toggle('on',b.dataset.g===(r||'전체')));
  $$('button',chips).forEach(b=>b.addEventListener('click',()=>{ const g=b.dataset.g; setChip(g); if(g==='전체') all(); else render(SHOPS.filter(s=>s.g===g),EN?`Doobom esthetics in <b>${rg(g)}</b>`:`<b>${g}</b> 지역의 두봄 에스테틱`); }));
  // search
  $('#findForm').addEventListener('submit',e=>{ e.preventDefault(); const q=$('#findQ').value.trim(); if(!q) return all();
    const ws=q.split(/\s+/); const hit=SHOPS.filter(s=>ws.every(w=>(s.n+' '+s.a+' '+s.g+' '+ar(s.a)+' '+rg(s.g)).toLowerCase().includes(w.toLowerCase()))); setChip(null); $$('button',chips).forEach(b=>b.classList.remove('on'));
    render(hit,EN?`Results for <b>"${q.replace(/[<>&"]/g,'')}"</b>`:`<b>"${q.replace(/[<>&"]/g,'')}"</b> 검색 결과`); });
  // near me
  $('#nearBtn').addEventListener('click',()=>{ if(!navigator.geolocation) return;
    title.innerHTML=EN?'Finding your location…':'내 위치를 확인하는 중입니다…';
    navigator.geolocation.getCurrentPosition(p=>{ const {latitude:a,longitude:o}=p.coords; const R=6371,rad=Math.PI/180;
      const dist=s=>{const dl=(s.la-a)*rad,dn=(s.lo-o)*rad; const h=Math.sin(dl/2)**2+Math.cos(a*rad)*Math.cos(s.la*rad)*Math.sin(dn/2)**2; return Math.round(2*R*Math.asin(Math.sqrt(h)));};
      const near=SHOPS.map(s=>({...s,d:dist(s)})).sort((x,y)=>x.d-y.d).slice(0,8);
      $$('button',chips).forEach(b=>b.classList.remove('on'));
      const tpNear=SHOPS.map(s=>({...s,d:dist(s)})).filter(s=>s.t==='tp').sort((x,y)=>x.d-y.d)[0];
      const list=near.some(s=>s.t==='tp')?near:[tpNear,...near.slice(0,7)];
      render(list,EN?'Doobom esthetics <b>near you</b>':'<b>내 주변</b> 두봄 에스테틱');
      const on=new Set(list.map(s=>s.n)); pinOf.forEach((g,s)=>g.classList.toggle('off',!on.has(s.n)));
    },()=>{ title.innerHTML=EN?'Location is unavailable. Please choose a region.':'위치 정보를 쓸 수 없어요. 지역을 눌러 찾아 주세요.'; },{timeout:8000});
  });
  all();
})();
