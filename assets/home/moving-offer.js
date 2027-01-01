// Shared affiliate placements. The campaign never receives calculator fields.
(() => {
  const find = selector => document.querySelector(selector);

  function mount(anchor, placement) {
    const offer = document.createElement('aside');
    offer.dataset.movingOffer = placement;
    offer.setAttribute('aria-label', '제휴 광고 · 이사피플');
    offer.style.cssText = 'box-sizing:border-box;max-width:630px;margin:16px auto;scroll-margin-bottom:90px;padding:14px;border:1px solid #d6dfe8;border-radius:13px;background:#fff;text-align:left;word-break:keep-all';
    offer.innerHTML = `
      <p style="margin:0 0 10px;font-size:14px;line-height:1.6;color:#33445b"><strong style="color:#0d1f3c">제휴 광고</strong>${placement === 'home' ? '' : ' · 이사피플 견적 신청이 승인되면 렌트체크가 마케팅이즈로부터 수수료를 받습니다.'}</p>
      <a href="https://dbdbdeep.com/ma/link.php?lncd=S00281123AC06145488Q"
         target="_blank" rel="sponsored noopener" referrerpolicy="origin"
         style="display:block;max-width:600px;margin:auto;scroll-margin-bottom:90px">
        <img src="https://dbdbdeep.com/site19/land/24people/img/600x130.jpg"
             alt="이사피플 원룸·투룸 소형이사 견적 알아보기 (새 창)"
             width="600" height="130" style="display:block;width:100%;height:auto"
             referrerpolicy="no-referrer" loading="lazy" decoding="async">
        ${placement === "home" ? '<span style="display:block;padding:7px 1px 0;color:#0d1f3c;font-size:14px;font-weight:700;line-height:1.5">원룸·투룸 이사비, 내 조건으로 견적 보기</span>' : ""}
      </a>
    `;
    const link = offer.querySelector('a');
    const banner = offer.querySelector('img');
    banner.addEventListener('error', () => { banner.hidden = true; banner.style.display = 'none'; if (!link.querySelector('span')) link.textContent = banner.alt; }, { once: true });

    // Use the site's existing analytics only. Never intercept the outbound link.
    function report(event) {
      try {
        (window.gtag || window.parent.gtag)?.('event', event, { placement });
      } catch { /* Analytics unavailable or embedded on a different origin. */ }
    }
    link.addEventListener('click', () => report('moving_offer_click'), { passive: true });
    banner.addEventListener('load', () => {
      if (!window.IntersectionObserver) return;
      const view = new IntersectionObserver(entries => {
        if (entries.some(e => e.intersectionRatio >= 0.5)) {
          view.disconnect();
          report('moving_offer_view');
        }
      }, { threshold: 0.5, rootMargin: '0px 0px -80px 0px' });
      view.observe(banner);
    }, { once: true });

    anchor.after(offer);
    return offer;
  }

  // Observe result visibility or list replacement, not form inputs or score values.
  function watch(placement, target, anchor, ready, options) {
    if (!target || !anchor) return;
    let offer;
    function sync() {
      if (!ready()) {
        if (offer) offer.hidden = true;
        return;
      }
      if (!offer) offer = mount(anchor, placement);
      offer.hidden = false;
    }
    new MutationObserver(sync).observe(target, options);
    sync();
  }

  const surface = document.currentScript?.dataset.offerSurface;
  const surfaces = new Set(['home','message','youth','conversion','monthly','acquisition','registration','brokerage','contribution','apartment','jeonse-ratio','rent-yield','rent-check','neighborhood-price']);
  // Keep one disclosure above the visible page header, including hash-routed tools.
  function showPartnerNotice() {
    if (!surfaces.has(surface) && !['guide','notice'].includes(surface)) return;
    if (window.self !== window.top && location.pathname.includes('/assets/home/renewal/')) {
      try { if (window.parent.document.querySelector('[data-rc-disclosure]')) return; } catch {}
    }
    if (document.querySelector('[data-rc-disclosure]')) return;
    const bar = document.createElement('div');
    bar.dataset.rcDisclosure = surface;
    bar.style.cssText = 'box-sizing:border-box;display:block;flex:none;width:100%;margin:0;padding:8px 14px;border-bottom:1px solid #dce3eb;background:#f5f7fa;color:#34465c;font:500 14px/1.55 Gmarket,"Malgun Gothic",sans-serif;letter-spacing:-.02em;text-align:center;word-break:keep-all;overflow-wrap:anywhere;white-space:normal';
    const tag = document.createElement('strong');
    tag.textContent = '광고';
    tag.style.cssText = 'font-size:inherit;font-weight:700;color:#0d1f3c;margin-right:7px';
    const subject = surface === 'guide' || surface === 'notice' ? '이 게시물은' : '이 사이트는';
    bar.append(tag, subject + ' 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.');
    const screens = surface === 'home' ? Array.from(document.querySelectorAll('body > main[id$="-screen"]')) : [];
    function place() {
      const host = screens.find(el => !el.hidden) || document.body;
      if (host.firstElementChild !== bar) host.prepend(bar);
    }
    place();
    const observer = new MutationObserver(place);
    screens.forEach(el => observer.observe(el,{attributes:true,attributeFilter:['hidden']}));
  }
  if (document.body) showPartnerNotice();
  else document.addEventListener('DOMContentLoaded',showPartnerNotice,{once:true});
  const [homeFood, homeElectronics, kitchenCampaign, searchCampaign, reserveCampaign] = [
    {
      "title": "크리스마스 & 연말 홈파티",
      "copy": "연말 홈파티 장보기",
      "href": "https://link.coupang.com/a/jypR1DmWUm",
      "image": "https://image7.coupangcdn.com/image/affiliate/event/promotion/2026/12/15/51714007eabf0065011419731d24c0de.jpg",
      "end": "2026-12-31",
      "labelDate": "12월 31일까지",
      "expires": 1798729200000
    },
    {
      "title": "가전·디지털 연말 어워즈 SALE",
      "copy": "연말 가전·디지털 특가",
      "href": "https://link.coupang.com/a/jypSmcsiQK",
      "image": "https://image12.coupangcdn.com/image/affiliate/event/promotion/2026/12/08/609cbbac351b00be01a505a5448ba88c.png",
      "end": "2026-12-30",
      "labelDate": "12월 30일까지",
      "expires": 1798642800000
    },
    {
      "title": "주방용품 SALE",
      "copy": "냄비·조리도구 둘러보기",
      "href": "https://link.coupang.com/a/jypSKKJPMa",
      "image": "https://img5c.coupangcdn.com/image/affiliate/event/promotion/2026/11/30/180c5ca8647000a101709e6939bd6e00.png",
      "end": "2026-12-27",
      "labelDate": "12월 27일까지",
      "expires": 1798383600000
    },
    {
      "title": "크리스마스 선물 마켓",
      "href": "https://link.coupang.com/a/jypSxUydzN",
      "image": "https://image4.coupangcdn.com/image/affiliate/event/promotion/2026/12/01/d90cfea85a70002f0170ec6983d5f5d0.png",
      "end": "2026-12-24",
      "labelDate": "12월 24일까지",
      "expires": 1798124400000
    },
    {
      "title": "유아동 X-MAS 홀리데이 특가",
      "href": "https://link.coupang.com/a/jypSaqcCT6",
      "image": "https://img4a.coupangcdn.com/image/affiliate/event/promotion/2026/12/15/7571a60728bf00830114ad731c21861d.png",
      "end": "2026-12-25",
      "labelDate": "12월 25일까지",
      "expires": 1798210800000
    }
  ];
  const bannerInventory = [[6,"가전디지털, 연말 어워즈 SALE (~12/30)","https://link.coupang.com/a/jEsdEGhm1Y","https://img1c.coupangcdn.com/image/affiliate/event/promotion/2026/12/08/609cbbac351b00be01a505a5448ba88c.png","2026-12-30"],[7,"가전디지털, 다이슨 (~12/30)","https://link.coupang.com/a/jEsdQovVJs","https://img1a.coupangcdn.com/image/affiliate/event/promotion/2026/12/08/1903d31a8a0800e101c6793d6697b166.jpg","2026-12-30"],[9,"가전디지털, 샤오미 (~12/30)","https://link.coupang.com/a/jEse2ykpQO","https://image13.coupangcdn.com/image/affiliate/event/promotion/2026/12/07/813a1128011200ec01612fc12c01bd01.jpg","2026-12-30"],[11,"가전디지털, 계림바스 (~12/30)","https://link.coupang.com/a/jEsfHUgqCO","https://img5a.coupangcdn.com/image/affiliate/event/promotion/2026/12/03/6b6b60d541af0067015282c2355bceb2.png","2026-12-30"],[13,"주방용품, 주방용품 SALE (~12/27)","https://link.coupang.com/a/jEsgBv2VFc","https://image12.coupangcdn.com/image/affiliate/event/promotion/2026/11/30/180c5ca8647000a101709e6939bd6e00.png","2026-12-27"],[14,"홈인테리어, 집꾸미기 SALE (~12/26)","https://link.coupang.com/a/jEsgL3hMfA","https://image6.coupangcdn.com/image/affiliate/event/promotion/2026/11/30/dc0c04a8e270009301706c6939bce415.png","2026-12-26"],[22,"로켓프레시, 1초 만에 한상차림","https://link.coupang.com/a/jEsk2Zhji0","https://img5a.coupangcdn.com/image/affiliate/event/promotion/2026/07/23/d1bfeb4f69f70002012ad5a3354db01b.png",null],[27,"로켓프레시, 유기농&친환경","https://link.coupang.com/a/jEsCEq7n7A","https://img2c.coupangcdn.com/image/affiliate/event/promotion/2026/03/12/62313a4cac4f00870140d760871cf57b.png",null],[31,"로켓프레시, 내 손 안에 홈 카페","https://link.coupang.com/a/jEsDOhCul2","https://image13.coupangcdn.com/image/affiliate/event/promotion/2026/01/28/98aa5a962f48006b01ce8f9a85b2b5ff.png",null],[34,"로켓프레시, 제철식탁","https://link.coupang.com/a/jEsFiXKiHY","https://img1c.coupangcdn.com/image/affiliate/event/promotion/2026/01/16/878d659b8b4800fe016c58183470fa64.png",null],[38,"로켓프레시, 1일 1특가","https://link.coupang.com/a/jEsGLz7VUi","https://img5c.coupangcdn.com/image/affiliate/event/promotion/2025/11/14/721ef6151fb800ea01d66ed0fbb6e6ed.png",null],[41,"로켓프레시, 인기상품 총집합! BEST","https://link.coupang.com/a/jEsHAFKly0","https://image9.coupangcdn.com/image/affiliate/event/promotion/2025/10/21/a5d84c2a0c17000701b7743b147c5350.png",null],[43,"로켓프레시, 오늘 메뉴 추천!","https://link.coupang.com/a/jEsIrYO0Xs","https://static.coupangcdn.com/image/affiliate/event/promotion/2025/10/21/3ed8e82ab51700e701b7443b147afec1.png",null],[46,"가전디지털, 로봇청소기 셀렉트샵","https://link.coupang.com/a/jEsJhPSt8D","https://static.coupangcdn.com/image/affiliate/event/promotion/2025/08/04/7fbb1b424c71003901a02a7c09d8c77c.png",null],[50,"골드박스","https://link.coupang.com/a/jEssaKjDHw","https://image6.coupangcdn.com/image/affiliate/event/promotion/2025/04/02/8b9fe570d2770053012c3c186f0a4205.png",null],[51,"문구/오피스, 집순이의 취미생활","https://link.coupang.com/a/jEsspSgUDs","https://img2c.coupangcdn.com/image/affiliate/event/promotion/2025/03/20/54b426168109000f01b377b8dfc5c2dc.png",null],[52,"가전디지털, AI가전 모음전","https://link.coupang.com/a/jEssZgJNee","https://image5.coupangcdn.com/image/affiliate/event/promotion/2025/03/17/6b10aac631da006a01f61f5917b59714.png",null],[55,"도서/문구, 책 한잔","https://link.coupang.com/a/jEst2F8SzY","https://img2c.coupangcdn.com/image/affiliate/event/promotion/2024/10/18/dc65f80f69d0001e01d299213f6045e2.png",null],[56,"홈인테리어, 로켓설치 가구/리빙 특가 상품","https://link.coupang.com/a/jEsuxyk4Ci","https://img5a.coupangcdn.com/image/affiliate/event/promotion/2024/09/27/1578b25ca54100dc01fcbc101842b57f.png",null],[61,"가전디지털, 가성비 게이밍 모니터","https://link.coupang.com/a/jEsws3beEe","https://img5c.coupangcdn.com/image/affiliate/event/promotion/2024/08/29/98593658311d00e201fbdb68ae41c32d.png",null],[65,"홈인테리어, 공간별 인테리어 추천","https://link.coupang.com/a/jEsx362F0C","https://image12.coupangcdn.com/image/affiliate/event/promotion/2024/07/19/b78b41126c9c00b601ecf7dae8982694.png",null],[68,"로켓프레시, 마트 기획전","https://link.coupang.com/a/jEszGYBqDY","https://image12.coupangcdn.com/image/affiliate/event/promotion/2024/04/15/2c63edc8a63f00d0010c101fa0423b80.png",null]];
  const campaigns = [homeFood, homeElectronics];
  const isLive = item => Date.now() < item.expires;
  if (surfaces.has(surface) || surface === 'guide' || surface === 'notice') {
    const style = document.createElement('style');
    style.textContent = `
      [data-rc-shop][hidden],[data-moving-offer][hidden]{display:none!important}
      [data-rc-shop]{container-type:inline-size;width:100%;min-width:0;box-sizing:border-box;margin:26px auto 34px;color:#112743;font-family:Gmarket,sans-serif;text-align:left;letter-spacing:-.03em;line-height:1.45;word-break:keep-all}
      [data-rc-shop] .rc-head{display:flex;align-items:center;gap:5px 12px;flex-wrap:wrap;margin-bottom:12px;font-size:21px;font-weight:700}
      [data-rc-shop] .rc-tag{font-size:12px;color:#586982;font-weight:500;margin-left:auto}
      [data-rc-shop] .rc-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
      [data-rc-shop] a.rc-promo{display:flex;align-items:center;background:#e2f5fc;color:#112743;text-decoration:none;border-radius:15px;overflow:hidden;justify-content:space-between;min-width:0}
      [data-rc-shop] a.rc-promo:only-child{grid-column:1/-1}
      [data-rc-shop] a.rc-promo:nth-child(2){background:#214d80;color:white}
      [data-rc-shop] a.rc-promo:nth-child(2) :is(span,small){color:#fff!important}
      [data-rc-shop] a:focus-visible{outline:2px solid #1565c0;outline-offset:2px}
      [data-rc-shop] .rc-copy{padding-left:26px;font-size:22px;line-height:1.35;font-weight:700}
      [data-rc-shop] .rc-copy small,[data-rc-shop] .rc-copy span{display:block;font-weight:500;font-size:13px}
      [data-rc-shop] .rc-copy small{margin-bottom:9px}
      [data-rc-shop] .rc-copy span{margin-top:15px}
      [data-rc-shop] .rc-promo img{width:164px;height:auto;display:block;mask-image:linear-gradient(90deg,transparent,black 12%)}
      [data-rc-shop] .rc-rotation{display:flex;align-items:center;gap:4px;box-sizing:border-box;margin-top:12px;padding:3px 4px 3px 12px;border:1px solid #dce4ee;background:#f5f8fc;border-radius:10px;line-height:1.35}
      [data-rc-shop] .rc-rotation .rc-chip{background:#143355;color:#ffe19a;padding:4px 8px;font-size:12px;border-radius:6px;font-weight:700;white-space:nowrap}
      [data-rc-shop] .rc-rotation a{flex:1;min-width:0;padding:11px 5px;font-size:15px;font-weight:700;color:#132c4c;text-decoration:none}
      [data-rc-shop] .rc-rotation a:hover{text-decoration:underline}
      [data-rc-shop] .rc-rotation button{flex:0 0 40px;min-width:0;width:40px;height:40px;padding:0;margin:0;border:0;background:transparent;color:#305170;font:700 15px Arial,sans-serif;cursor:pointer;border-radius:7px}
      [data-rc-shop] .rc-rotation button:hover{background:#e4ebf6}
      [data-rc-shop] .rc-rotation .rc-next{font-size:26px}
      [data-rc-shop] .rc-rotation :focus-visible{outline:2px solid #1565c0}
      @container(max-width:340px){[data-rc-shop] .rc-rotation a{font-size:13px;padding-inline:2px}}
      @container(max-width:380px){[data-rc-shop] .rc-rotation a.rc-reserve{font-size:clamp(12px,3.65cqw,14px);padding-inline:0;letter-spacing:-.05em;line-height:20.25px}}
      @container(max-width:340px){[data-rc-shop] .rc-rotation a.rc-reserve{line-height:17.55px}}
      [data-rc-shop] iframe{display:block;border:0;width:100%;height:44px;margin-top:12px;min-height:0}

      @container (max-width:800px){
        [data-rc-shop] .rc-promo img{width:124px}
        [data-rc-shop] .rc-copy{padding-left:14px;font-size:17px}
        [data-rc-shop] .rc-copy small,[data-rc-shop] .rc-copy span{font-size:12px}
      }
      @container (max-width:550px){
        [data-rc-shop] .rc-pair{gap:10px}
        [data-rc-shop] a.rc-promo:not(:only-child){flex-direction:column-reverse;align-items:stretch;border-radius:12px}
        [data-rc-shop] .rc-promo:not(:only-child) img{width:100%;mask-image:none}
        [data-rc-shop] .rc-promo:only-child img{width:min(40%,136px)}
        [data-rc-shop] .rc-copy{padding:12px;font-size:15px;text-wrap:balance;overflow-wrap:anywhere}
        [data-rc-shop] .rc-copy small{font-size:11px;margin-bottom:5px}
        [data-rc-shop] .rc-promo:not(:only-child) .rc-copy span{display:none}
        [data-rc-shop] .rc-head{font-size:17px;gap:3px}
        [data-rc-shop] .rc-tag{font-size:11px}
      }`;
    document.head.append(style);
  }

  function addRecommendations(box) {
    const standardItems = [
      ['쿠팡 골드박스', 'https://link.coupang.com/a/jxS28tsveu'],
      ['가구·홈인테리어', offers.interior.href],
      ['자취방 주방용품', offers.kitchen.href],
      ['가전·디지털', offers.appliances.href],
      ['코멧 이사박스', offers.boxes.href]
    ];
    const row = document.createElement('div');
    row.className = 'rc-rotation';
    row.setAttribute('role','group');
    row.setAttribute('aria-label','쿠팡 추천 바로가기');
    row.innerHTML = `
      <span class="rc-chip">추천</span>
      <a target="_top" rel="sponsored noopener" referrerpolicy="origin"></a>
      <button type="button" class="rc-play"></button>
      <button type="button" class="rc-next" aria-label="다음 추천 보기">›</button>`;
    const link = row.querySelector('a');
    const play = row.querySelector('.rc-play');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0, paused = motion.matches, timer;
    const liveItems = () => [
      ...[searchCampaign, reserveCampaign].filter(isLive).slice(0, 1).map(x => [x.title, x.href]),
      ...standardItems
    ];
    function render() {
      const items = liveItems();
      index %= items.length;
      const [label, href] = items[index];
      link.textContent = label + ' ↗';
      link.href = href;
      link.classList.toggle('rc-reserve', href === reserveCampaign.href);
      play.textContent = paused ? '▶' : 'Ⅱ';
      play.setAttribute('aria-label',paused ? '추천 자동 전환 시작' : '추천 자동 전환 정지');
    }
    function schedule() {
      clearTimeout(timer);
      if (paused || document.hidden || link.matches(':hover, :focus, :active')) return;
      timer = setTimeout(next, 3000);
    }
    function next() {
      index = (index + 1) % liveItems().length;
      render();
      schedule();
    }
    play.addEventListener('click', () => { paused = !paused; render(); schedule(); });
    row.querySelector('.rc-next').addEventListener('click',next);
    for (const event of ['pointerenter','pointerdown','focus']) {
      link.addEventListener(event, () => clearTimeout(timer));
    }
    for (const event of ['pointerleave','pointercancel','blur']) link.addEventListener(event,schedule);
    const refresh = () => { render(); schedule(); };
    window.addEventListener('pageshow',refresh);
    document.addEventListener('visibilitychange',refresh);
    for (const item of [searchCampaign, reserveCampaign].filter(isLive)) {
      setTimeout(() => { index = 0; refresh(); }, item.expires - Date.now());
    }
    motion.addEventListener?.('change', () => { paused = motion.matches; render(); schedule(); });
    box.querySelector('iframe').before(row);
    render();
    schedule();
  }

  function shop(placement) {
    const box = document.createElement('aside');
    box.dataset.rcShop = placement;
    box.setAttribute('aria-label','쿠팡 파트너스 제휴 광고');
    box.innerHTML = `
      <div class="rc-head"><span>쿠팡 상품 검색</span><span class="rc-tag">제휴 광고 · 쿠팡 파트너스</span></div>
      <iframe title="쿠팡 상품 검색" src="https://coupa.ng/crYWGx" width="100%" height="44" frameborder="0" scrolling="no" referrerpolicy="origin" loading="lazy"></iframe>`;

    addRecommendations(box);
    const visible = campaigns.filter(isLive);
    if (!visible.length) {
      const pair = document.createElement('div');
      pair.className = 'rc-pair';
      for (const eventId of [50,38]) {
        const event = bannerInventory.find(row => row[0] === eventId && !row[4]);
        if (!event) continue;
        const [,label,url,src] = event;
        const link = document.createElement('a');
        link.href = url;
        link.rel = 'sponsored noopener';
        link.target = '_top';
        link.referrerPolicy = 'origin';
        link.style.cssText = 'display:grid;place-items:center;max-width:320px;width:100%;margin:auto;border-radius:12px;overflow:hidden;background:#eef4fb;text-align:center';
        const image = document.createElement('img');
        image.alt = '광고 · 쿠팡 '+label;
        image.style.cssText = 'width:100%;height:auto;aspect-ratio:1;display:block';
        image.referrerPolicy = 'no-referrer';
        image.onerror = () => { link.textContent = image.alt+' →'; link.style.minHeight = '100px'; };
        link.append(image);
        pair.append(link);
        image.src = src;
      }
      box.querySelector('.rc-head span').textContent = '쿠팡 오늘의 특가';
      box.querySelector('.rc-head').after(pair);
      return box;
    }
    const title = box.querySelector('.rc-head span');
    const pair = document.createElement('div');
    pair.className = 'rc-pair';
    title.textContent = '오늘의 쿠팡 기획전';
    for (const item of visible) {
      const link = document.createElement('a');
      link.className = 'rc-promo';
      link.href = item.href;
      link.setAttribute('aria-label', item.copy + ' · ' + item.title + ' · ' + item.labelDate);
      link.target = '_top';
      link.rel = 'sponsored noopener';
      link.referrerPolicy = 'origin';
      link.innerHTML = `<span class="rc-copy"><small>${item.labelDate}</small>${item.copy}<span>기획전 보기　→</span></span>
        <img width="545" height="545" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
      const img = link.querySelector('img');
      img.addEventListener('error', () => img.remove(), { once: true });
      img.src = item.image;
      link.dataset.expires = String(item.expires);
      pair.append(link);
    }
    box.querySelector('.rc-head').after(pair);
    function expire() {
      for (const link of pair.children ? Array.from(pair.children) : []) {
        if (Date.now() >= Number(link.dataset.expires)) link.remove();
      }
      if (pair.firstElementChild) return;
      pair.remove();
      title.textContent = '쿠팡 상품 검색';
      window.removeEventListener('pageshow', expire);
      document.removeEventListener('visibilitychange', expire);
    }
    window.addEventListener('pageshow', expire);
    document.addEventListener('visibilitychange', expire);
    for (const item of visible) setTimeout(expire, Math.max(0, item.expires - Date.now()));
    return box;
  }
  // Use the approved links without adding page data or changing the destination.
  const offers = {
    kitchen: {
      image: 'https://ads-partners.coupang.com/banners/1067972?trackingCode=AF3885044&subId=&traceId=V0-301-2b8ef06377ec8f50-I1067972&w=728&h=90',
      label: '자취방 주방용품',
      href: 'https://link.coupang.com/a/jxS5UjVOpM'
    },
    interior: {
      image: 'https://ads-partners.coupang.com/banners/1067971?trackingCode=AF3885044&subId=&traceId=V0-301-2f679fc6bd8f2e58-I1067971&w=728&h=90',
      label: '가구·홈인테리어',
      href: 'https://link.coupang.com/a/jxTcg9F81I'
    },
    appliances: {
      image: 'https://ads-partners.coupang.com/banners/1067965?trackingCode=AF3885044&subId=&traceId=V0-301-5f9bd61900e673c0-I1067965&w=728&h=90',
      label: '가전·디지털',
      href: 'https://link.coupang.com/a/jxS415U7VY'
    },
    boxes: {
      image: 'https://thumbnail.coupangcdn.com/thumbnails/remote/230x230ex/image/retail/images/1605038729244033-bfe43308-8f72-4b84-8150-2c140d00119d.jpg',
      label: '이삿짐 포장용 코멧 이사박스',
      href: 'https://link.coupang.com/a/jxQtkmYBO0'
    }
  };
  const topics = {
    youth: 'kitchen', monthly: 'kitchen', conversion: 'interior',
    acquisition: 'appliances', registration: 'interior', brokerage: 'boxes',
    contribution: 'appliances', apartment: 'interior',
    'jeonse-ratio': 'boxes', 'rent-yield': 'appliances', 'rent-check': 'kitchen', 'neighborhood-price': 'interior',
    tenant: 'boxes', district: 'interior', ratio: 'appliances'
  };

  const designs = {
    kitchen: ['#fff1d5','#83360a','첫 자취에 필요한 냄비와 식기, 조리도구를 한곳에서 비교해 보세요.'],
    interior: ['#fff0f1','#892e45','집 구조와 방 크기에 맞는 가구와 수납용품을 찾아보세요.'],
    appliances: ['#e5edff','#183f91','입주 예산을 잡을 때 냉장고와 세탁기 가격도 비교해 보세요.'],
    boxes: ['#ffe5dc','#872f20','포장할 짐에 맞춰 박스 크기와 묶음 수량을 확인해 보세요.']
  };
  const resultLabels = {
    youth: '첫 자취에 필요한 냄비와 식기',
    monthly: '자취방 주방용품 둘러보기',
    conversion: '이사할 집에 맞는 가구와 수납장',
    acquisition: '입주 가전 가격 비교하기',
    registration: '새집에 놓을 가구와 수납용품',
    contribution: '입주 전 가전 예산 알아보기',
    apartment: '우리 집에 맞는 가구 찾기',
    brokerage: '이사박스 크기와 수량 확인하기'
  };

  function resultOffer(key, placement) {
    const item = offers[topics[key]];
    const square = topics[key] === 'boxes';
    const modal = placement === 'youth';
    const box = document.createElement('aside');
    box.dataset.rcShop = placement;
    box.setAttribute('aria-label','쿠팡 파트너스 제휴 광고');
    box.style.cssText = `box-sizing:border-box;width:${modal ? 'calc(100% - 40px)' : '100%'};max-width:728px;min-width:0;margin:${modal ? '16px auto 0' : '14px auto'};text-align:left;word-break:keep-all;overflow-wrap:anywhere;letter-spacing:-.025em;font-family:Gmarket,sans-serif;`;
    box.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin:0 0 8px">
        <span style="font-size:14px;line-height:1.45;color:#102440;font-weight:700">${resultLabels[key]}</span>
        <span style="flex:none;border:1px solid #ced6df;border-radius:5px;color:#485b72;font-size:11px;font-weight:500;line-height:18px;white-space:nowrap;padding:1px 6px">제휴 광고</span>
      </div>
      <a href="${item.href}" target="_top" rel="sponsored noopener" referrerpolicy="origin"
         style="display:flex;align-items:center;justify-content:space-between;gap:10px;box-sizing:border-box;min-height:40px;width:100%;margin:0;padding:0;border:0;background:transparent;text-decoration:none">
        <span style="display:${square ? 'block' : 'none'};font-size:14px;font-weight:700;color:#24579c;line-height:1.5">${square ? '코멧 이사박스' : item.label} 보기 →</span>
      </a>`;

    const link = box.querySelector('a');
    const img = document.createElement('img');
    img.alt = square ? '' : item.label + ' 쿠팡에서 보기';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.width = square ? 230 : 728;
    img.height = square ? 230 : 90;
    img.style.cssText = 'display:block;object-fit:contain;flex:none;height:auto;padding:0;margin:0;border:0;border-radius:0;' +
      (square ? 'width:68px;max-width:30%' : 'width:100%;max-width:728px');
    img.addEventListener('error', () => {
      img.remove();
      link.firstElementChild.style.display = 'block';
    }, { once:true });
    link.append(img);
    img.src = item.image;
    return box;
  }

  function relatedOffer(key, placement) {
    const category = topics[key] || key;
    const item = offers[category];
    const square = category === 'boxes';
    const [bg,ink,summary] = designs[category];
    const box = document.createElement('aside');
    box.dataset.rcShop = placement;
    box.setAttribute('aria-label','쿠팡 파트너스 제휴 광고');
    box.style.cssText = 'box-sizing:border-box;width:100%;max-width:728px;min-width:0;margin:18px auto;text-align:left;word-break:keep-all;overflow-wrap:anywhere;line-height:1.5;font-family:Gmarket,sans-serif';
    box.innerHTML = `
      <div style="background:white;border-radius:12px 12px 0 0;padding:6px 10px;color:#42516a;font-size:12px;font-weight:500">제휴 광고 · 쿠팡 파트너스</div>
      <a href="${item.href}" target="_top" rel="sponsored noopener" referrerpolicy="origin"
         style="display:flex;flex-direction:${square ? 'row' : 'column'};align-items:center;text-decoration:none;background:${bg};border-radius:12px;box-sizing:border-box">
        <span style="box-sizing:border-box;display:block;width:100%;min-width:0;padding:14px 16px">
          <span style="display:block;color:${ink};font-size:18px;font-weight:700;line-height:1.4">${item.label}</span>
          <span style="display:block;margin-top:5px;color:#24354c;font-size:14px;font-weight:500;line-height:1.55">${summary}</span>
          <span style="display:${square ? 'inline-block' : 'none'};margin-top:10px;background:${ink};color:white;border-radius:8px;font-size:13px;font-weight:700;padding:7px 12px">쿠팡에서 보기 →</span>
        </span>
      </a>`;

    const link = box.querySelector('a');
    const img = document.createElement('img');
    img.alt = square ? '코멧 이사박스' : item.label + ' 쿠팡에서 보기';
    img.width = square ? 230 : 728;
    img.height = square ? 230 : 90;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.style.cssText = 'display:block;flex:none;height:auto;object-fit:contain;border:0;' +
      (square ? 'width:33%;max-width:160px;margin:0 12px 0 0;border-radius:8px' :
        'width:100%;max-width:728px;margin:0;border-radius:0');
    img.addEventListener('error', () => {
      img.remove();
      link.querySelector('span > span:last-child').style.display = 'inline-block';
    }, {once:true});
    link.append(img);
    img.src = item.image;
    return box;
  }
  function campaignCard(item, placement, modal = false) {
    const box = document.createElement('aside');
    box.dataset.rcShop = placement;
    box.setAttribute('aria-label', '쿠팡 파트너스 제휴 광고');
    box.style.cssText = `box-sizing:border-box;width:${modal ? 'calc(100% - 40px)' : '100%'};max-width:728px;min-width:0;margin:14px auto;text-align:left;word-break:keep-all;font-family:Gmarket,sans-serif`;
    box.innerHTML = `<div class="rc-head"><span>오늘의 쿠팡 기획전</span><span class="rc-tag">제휴 광고 · 쿠팡 파트너스</span></div>
      <div class="rc-pair"><a class="rc-promo" href="${item.href}" target="_top" rel="sponsored noopener" referrerpolicy="origin"><span class="rc-copy"><small>${item.labelDate}</small>${item.copy || item.title}<span>기획전 보기　→</span></span><img width="545" height="545" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a></div>`;

    const img = box.querySelector('img');
    img.addEventListener('error', () => img.remove(), { once: true });
    box.querySelector('a').setAttribute('aria-label', item.title + ' · ' + item.labelDate);
    img.src = item.image;
    return box;
  }
  // Use the same KST cutoffs for fresh visits and pages left open overnight.
  function refreshAtEnd(refresh) {
    for (const item of [searchCampaign, reserveCampaign, kitchenCampaign, ...campaigns]) {
      if (isLive(item)) setTimeout(refresh, Math.max(0, item.expires - Date.now()));
    }
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
  }

  function candidates(key) {
    const gift = isLive(searchCampaign) ? searchCampaign : reserveCampaign;
    const first = {
      message: gift, youth: kitchenCampaign, monthly: kitchenCampaign, conversion: gift,
      acquisition: homeElectronics, registration: homeFood, brokerage: gift,
      contribution: homeElectronics, apartment: homeFood,
      'jeonse-ratio': gift, 'rent-yield': homeElectronics, 'rent-check': kitchenCampaign, 'neighborhood-price': homeFood,
      boxes: gift, interior: homeFood, appliances: homeElectronics
    }[key];
    return [first, gift, homeElectronics, homeFood].filter(item => item && isLive(item));
  }

  if (surface === 'guide' || surface === 'notice') {
    const disclosure = find('[data-rc-disclosure]');
    const header = find('header.site-head');
    if (disclosure && header) {
      Object.assign(disclosure.style,{position:'sticky',top:'0px',zIndex:'1001'});
      const align = () => {
        const height = disclosure.offsetHeight;
        header.style.top = height+'px';
        document.documentElement.style.scrollPaddingTop = (height+header.offsetHeight+8)+'px';
      };
      align();
      if (window.ResizeObserver) new ResizeObserver(align).observe(disclosure);
      else window.addEventListener('resize',align);
    }
    const root = surface === 'notice' ? find('main.housing-detail article') : (find('main') || find('body > .wrap'));
    if (!root) return;
    const profile = root.querySelector('.rc-author-profile');
    // Keep the publisher's existing slots, including manually curated inline placements.
    const existing = root.querySelectorAll('[data-guide-ad]');
    if (!existing.length) {
      const slot = document.createElement('div');
      slot.dataset.guideAd = surface === 'notice' ? 'appliances' : 'interior';
      if (profile) profile.before(slot);
      else root.append(slot);
    }
    if (existing.length < 2) {
      const headings = Array.from(root.querySelectorAll('h2')).filter(h => !h.closest('[data-guide-ad], .rc-author-profile, table, .related'));
      const middle = headings[Math.floor(headings.length / 2)];
      // Insert at a section boundary; never interrupt a table, application link or paragraph.
      const boundary = middle?.closest('section.section') || middle;
      if (boundary && root.contains(boundary)) {
        const slot = document.createElement('div');
        slot.dataset.guideAd = surface === 'notice' ? 'youth' : 'appliances';
        boundary.before(slot);
      }
    }
    const slots = Array.from(root.querySelectorAll('[data-guide-ad]'))
      .filter(slot => !slot.firstElementChild && offers[topics[slot.dataset.guideAd] || slot.dataset.guideAd])
      .map(slot => ({slot, key: slot.dataset.guideAd}));
    const inventory = bannerInventory;
    const title = document.title;
    const preferred = /마곡|미리내집|장기전세/.test(title) ? [46,52,56,65] : /청년|원룸|자취/.test(title) ? [22,31,51,55,61,13,65,9]
      : /재개발|재건축|정비|이주|이사/.test(title) ? [56,65,11,7,14,46,52,13]
      : /아파트|실거래|매매/.test(title) ? [46,52,6,9,7,11,31,56]
      : [38,41,43,34,27,68,50,22,13,14];
    const failed = new Set();
    const path = location.pathname.replace(/index\.html$/, '');
    let day, previous = [];
    try { previous = JSON.parse(sessionStorage.getItem('rc-last-banners') || '[]'); } catch {}
    if (!Array.isArray(previous)) previous = [];
    function renderGuide() {
      const today = Math.floor((Date.now()+32400000)/86400000);
      if (day === today) return;
      day = today;
      let hash = 2166136261;
      for (const ch of path) hash = Math.imul(hash ^ ch.charCodeAt(0),16777619);
      const pool = inventory.filter(([id,,,,end]) => !failed.has(id) && (!end || Date.now() < Date.parse(end+'T15:00:00Z')));
      const ids = [];
      slots.forEach(({slot,key},i) => {
        const fresh = pool.filter(([id]) => !previous.includes(id));
        const choices = fresh.length ? fresh : pool;
        const themed = choices.filter(([id]) => preferred.includes(id));
        const options = (i === 0 || /마곡|미리내집|장기전세/.test(title)) && themed.length ? themed : choices;
        if (!options.length) { slot.replaceChildren(); slot.hidden = true; return; }
        const item = options[((hash>>>0)+today+i*13)%options.length];
        pool.splice(pool.indexOf(item),1);
        const [id,label,url,src] = item;
        ids.push(id);
        const link = document.createElement('a');
        link.dataset.rcShop = surface+'_'+key+'_'+i;
        link.href = url;
        link.target = '_top';
        link.rel = 'sponsored noopener';
        link.referrerPolicy = 'origin';
        link.style.cssText = 'display:block;width:100%;max-width:320px;margin:24px auto;padding:0;border:0;line-height:0';
        const img = document.createElement('img');
        img.alt = '광고 · 쿠팡 '+label;
        img.loading = 'lazy';
        img.referrerPolicy = 'no-referrer';
        img.style.cssText = 'display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain;margin:0';
        img.onerror = () => {
          if (!slot.contains(img)) return;
          link.textContent = img.alt+' →';
          link.style.cssText = 'display:block;box-sizing:border-box;max-width:320px;margin:24px auto;padding:20px 12px;background:#eef4fb;color:#112743;border-radius:12px;text-align:center;line-height:1.5';
        };
        slot.hidden = false;
        link.append(img);
        slot.replaceChildren(link);
        img.src = src;
      });
      try { sessionStorage.setItem('rc-last-banners',JSON.stringify(ids)); } catch {}
    }
    renderGuide();
    function midnight() {
      setTimeout(() => { renderGuide(); midnight(); },86400000-(Date.now()+32400000)%86400000+50);
    }
    midnight();
    window.addEventListener('pageshow',renderGuide);
    document.addEventListener('visibilitychange',renderGuide);
    if (surface === 'guide' && slots.length && /이사|이주 통보|입주 준비/.test(document.title) && !find('[data-moving-offer]')) {
      mount(profile?.previousElementSibling || slots[slots.length - 1].slot, 'guide_move');
    }
    return;
  }

  function bind(key, target, anchor, ready, guide, placement=key) {
    if(!target || !anchor) return;
    let cards, moving, current;
    function sync(){
      const active=ready();
      if(active) {
        // Home already displays both main cards and the seasonal recommendation.
        const item = candidates(key).find(x => surface !== 'home' || x === kitchenCampaign);
        if (!cards || current !== item) {
          current = item;
          const next = item ? campaignCard(item, placement, placement === 'youth') : resultOffer(key, placement);
          if (cards) cards.replaceWith(next);
          cards = next;
        }
        // Apartment details are rebuilt when the area or contract type changes.
        const result = key==='apartment'
          ? target.querySelector('.deals, section.card') || anchor
          : key==='rent-check' ? target.querySelector('.verdict') : anchor;
        if(result.nextElementSibling!==cards) result.after(cards);
        if(!moving && !['contribution','apartment','jeonse-ratio','rent-yield','rent-check','neighborhood-price'].includes(key)) {
          moving=mount(guide || (target!==anchor && target.contains(anchor) ? target : cards),placement);
        }
      }
      if(cards) cards.hidden=!active;
      if(moving) moving.hidden=!active;
    }
    refreshAtEnd(sync);
    new MutationObserver(sync).observe(target,{attributes:true,attributeFilter:['hidden','class','style'],childList:['apartment','neighborhood-price','rent-check'].includes(key)});
    sync();
  }
  if(surface==='message'){
    const result = find('.resultbox');
    if (!result) return;
    let card, current;
    function showOffer(){
      const item = candidates('message')[0];
      if (card && current === item) return;
      current = item;
      const next = item ? campaignCard(item, 'message') : relatedOffer('interior', 'message');
      if (card) card.replaceWith(next);
      else result.after(next);
      card = next;
    }
    find('#make')?.addEventListener('click', showOffer);
    find('#copy')?.addEventListener('click', showOffer);
    refreshAtEnd(() => { if (card) showOffer(); });
    return;
  }
  if(surface==='home'){
    find('#compact-home .housing-line')?.after(shop('home'));
    const reading=find('#compact-home #insights');
    if(reading) mount(reading,'home');
    const score=find('#ys-result');
    bind('youth',score,find('#ys-result .ys-scores') || score,()=>!score.hidden,find('.ys-sources'),'home_youth');
  } else if(surface==='youth'){
    const modal=find('#modalBg');
    bind('youth',modal,find('#mTop') || find('#resetBtn'),()=>modal.classList.contains('on'),find('#resetBtn'));
  } else if(surface==='contribution'){
    for(const id of ['ownerResult','buyerResult']){
      const result=find('#'+id);
      bind(surface,result,result?.querySelector('.rcard.main') || result,()=>result.style.display==='block',null,id);
    }
  } else if(surface==='apartment'){
    const view=find('#view'), content=find('#content');
    if(view) bind(surface,view,view,()=>view.classList.contains('detpad'));
    else if(content) bind(surface,content,content,()=>!content.hidden);
  } else if(surface==='rent-check'){
    function connectNearby(){
      const box=find('#nearbyResult');
      if(!box) return;
      watcher.disconnect();
      bind(surface,box,box,()=>!!box.querySelector('.verdict') && !!box.querySelector('tr[data-nearby-index]'));
    }
    const watcher=new MutationObserver(connectNearby);
    watcher.observe(find('#result').parentNode,{childList:true});
    connectNearby();
  } else if(surface==='neighborhood-price'){
    const deals=find('#deals');
    if(deals) bind(surface,deals,find('#summary'),()=>!deals.matches('.loading,.empty') && deals.childElementCount>0);
  } else if(surface==='jeonse-ratio' || surface==='rent-yield'){
    const result=find('#result');
    bind(surface,result,result?.querySelector('.main,.result-main'),()=>result.classList.contains('show'));
  } else if(surfaces.has(surface)){
    const result=find('#result'), guide=find('.v2-content-guide');
    const bottom=guide?.closest('details') || guide || find('details.sources') || find('section.basis');
    const embedded=location.pathname.includes('/renewal/');
    bind(surface,result,result?.querySelector(':scope > .main, :scope > .result-main, :scope > .costs') || result,()=>embedded && surface==='monthly' ? !result.hidden : result.classList.contains('show'),bottom,embedded?'home_'+surface:surface);
  }
  const list = find('#list[aria-label="모집공고 목록"]');
  watch('home_housing', list, find('#retry'), () => !!list.querySelector('article.card'), { childList: true });
  const notices = find('.housing-index #housingLatest');
  watch('housing', notices, notices, () => !!notices.querySelector('a.housing-card'), { childList: true });
})();
