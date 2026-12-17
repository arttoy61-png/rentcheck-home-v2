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
  const surfaces = new Set(['home','youth','conversion','monthly','acquisition','registration','brokerage','contribution','apartment']);
  const end = Date.parse('2026-12-21T00:00:00+09:00');
  const campaigns = [
    {
      title: '세제 할인 대전',
      href: 'https://link.coupang.com/a/jxSVOkJ1yu',
      image: 'https://img4a.coupangcdn.com/image/affiliate/event/promotion/2026/12/16/d5719d07c6bf009d011484736d306914.png'
    },
    {
      title: '겨울맞이 생필품',
      href: 'https://link.coupang.com/a/jxYIL4XO8a',
      image: 'https://img2c.coupangcdn.com/image/affiliate/event/promotion/2026/12/16/24719d07d0bf007901146f736d2fc27f.png'
    }
  ];
  if (surfaces.has(surface)) {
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
      [data-rc-shop] iframe{display:block;border:0;width:100%;height:44px;margin-top:12px;min-height:0}
      [data-rc-shop] .rc-disc{font-size:12px;color:#59687b;line-height:1.6;margin-top:9px}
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
        [data-rc-shop] .rc-copy{padding:12px;font-size:15px}
        [data-rc-shop] .rc-copy small{font-size:11px;margin-bottom:5px}
        [data-rc-shop] .rc-promo:not(:only-child) .rc-copy span{display:none}
        [data-rc-shop] .rc-head{font-size:17px;gap:3px}
        [data-rc-shop] .rc-tag{font-size:11px}
      }`;
    document.head.append(style);
  }

  function shop(placement) {
    const box = document.createElement('aside');
    box.dataset.rcShop = placement;
    box.setAttribute('aria-label','쿠팡 파트너스 제휴 광고');
    box.innerHTML = `
      <div class="rc-head"><span>쿠팡 상품 검색</span><span class="rc-tag">제휴 광고 · 쿠팡 파트너스</span></div>
      <iframe title="쿠팡 상품 검색" src="https://coupa.ng/crYWGx" width="100%" height="44" frameborder="0" scrolling="no" referrerpolicy="origin" loading="lazy"></iframe>
      <div class="rc-disc">쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</div>`;
    if (Date.now() >= end) return box;
    const title = box.querySelector('.rc-head span');
    const pair = document.createElement('div');
    pair.className = 'rc-pair';
    title.textContent = '이번 주 생활용품 기획전';
    for (const item of campaigns) {
      const link = document.createElement('a');
      link.className = 'rc-promo';
      link.href = item.href;
      link.target = '_blank';
      link.rel = 'sponsored noopener';
      link.referrerPolicy = 'origin';
      link.innerHTML = `<span class="rc-copy"><small>12월 20일까지</small>${item.title}<span>기획전 보기　→</span></span>
        <img width="545" height="545" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
      const img = link.querySelector('img');
      img.addEventListener('error', () => img.remove(), { once: true });
      img.src = item.image;
      pair.append(link);
    }
    box.querySelector('.rc-head').after(pair);
    function expire() {
      if (Date.now() < end) return;
      pair.remove();
      title.textContent = '쿠팡 상품 검색';
      window.removeEventListener('pageshow', expire);
      document.removeEventListener('visibilitychange', expire);
    }
    window.addEventListener('pageshow', expire);
    document.addEventListener('visibilitychange', expire);
    setTimeout(expire, Math.max(0,end-Date.now()));
    return box;
  }
  // Use the approved links without adding page data or changing the destination.
  const offers = {
    kitchen: {
      label: '자취방 주방용품',
      href: 'https://link.coupang.com/a/jxS5UjVOpM',
      image: 'https://ads-partners.coupang.com/banners/1067972?trackingCode=AF3885044&subId=&traceId=V0-301-2b8ef06377ec8f50-I1067972&w=728&h=90'
    },
    interior: {
      label: '가구·홈인테리어',
      href: 'https://link.coupang.com/a/jxTcg9F81I',
      image: 'https://ads-partners.coupang.com/banners/1067971?trackingCode=AF3885044&subId=&traceId=V0-301-2f679fc6bd8f2e58-I1067971&w=728&h=90'
    },
    appliances: {
      label: '가전·디지털',
      href: 'https://link.coupang.com/a/jxS415U7VY',
      image: 'https://ads-partners.coupang.com/banners/1067965?trackingCode=AF3885044&subId=&traceId=V0-301-5f9bd61900e673c0-I1067965&w=728&h=90'
    },
    boxes: {
      label: '이삿짐 포장용 코멧 이사박스',
      href: 'https://link.coupang.com/a/jxQtkmYBO0'
    }
  };
  const topics = {
    youth: 'kitchen', monthly: 'kitchen', conversion: 'interior',
    acquisition: 'appliances', registration: 'interior', brokerage: 'boxes',
    contribution: 'appliances', apartment: 'interior',
    tenant: 'boxes', district: 'interior', ratio: 'appliances'
  };

  function relatedOffer(key, placement) {
    const item = offers[topics[key]];
    const box = document.createElement('aside');
    box.dataset.rcShop = placement;
    box.setAttribute('aria-label', '쿠팡 파트너스 제휴 광고');
    box.style.cssText = 'box-sizing:border-box;width:100%;max-width:758px;min-width:0;margin:20px auto;padding:14px;border:1px solid #dce3ec;border-radius:14px;background:white;text-align:left;line-height:1.5;word-break:keep-all;overflow-wrap:anywhere';
    box.innerHTML = `
      <div style="font-size:12px;font-weight:700;color:#48586e">제휴 광고 · 쿠팡 파트너스</div>
      <div style="margin:4px 0 10px;font-size:12px;color:#48586e">쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</div>
      <a target="_blank" rel="sponsored noopener" referrerpolicy="origin" style="display:block;text-decoration:none;border:0;background:#f1f5fa;border-radius:10px;overflow:hidden;padding:0">
        <span style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:13px 14px;font-size:16px;font-weight:700;color:#0d1f3c">${item.label}
          <span style="font-size:12px;color:#305580;white-space:nowrap">쿠팡에서 보기 ↗</span>
        </span>
      </a>`;
    const link = box.querySelector('a');
    link.href = item.href;
    if (item.image) {
      const img = document.createElement('img');
      img.alt = '';
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      img.width = 728;
      img.height = 90;
      img.style.cssText = 'display:block;width:100%;height:auto;margin:0;border:0';
      img.addEventListener('error', () => img.remove(), {once:true});
      img.src = item.image;
      link.append(img);
    }
    return box;
  }
  if (surface === 'guide') {
    const slot = find('[data-guide-ad]');
    if (slot && offers[topics[slot.dataset.guideAd]] && !slot.firstElementChild) {
      slot.append(relatedOffer(slot.dataset.guideAd, 'guide_' + slot.dataset.guideAd));
    }
    return;
  }
  function bind(key, target, anchor, ready, guide, placement=key) {
    if(!target || !anchor) return;
    let cards, moving;
    function sync(){
      const active=ready();
      if(active && !cards){
        cards=relatedOffer(key,placement);
        const nav=anchor.nextElementSibling;
        (nav?.matches('.v2-result-next') ? nav : anchor).after(cards);
        if(!['contribution','apartment'].includes(key)) moving=mount(guide || cards,placement);
      }
      if(cards) cards.hidden=!active;
      if(moving) moving.hidden=!active;
    }
    new MutationObserver(sync).observe(target,{attributes:true,attributeFilter:['hidden','class','style']});
    sync();
  }
  if(surface==='home'){
    find('#compact-home .housing-line')?.after(shop('home'));
    const reading=find('#compact-home #insights');
    if(reading) mount(reading,'home');
    const score=find('#ys-result');
    bind('youth',score,score,()=>!score.hidden,find('.ys-sources'),'home_youth');
  } else if(surface==='youth'){
    const modal=find('#modalBg');
    bind('youth',modal,find('#resetBtn'),()=>modal.classList.contains('on'));
  } else if(surface==='contribution'){
    for(const id of ['ownerResult','buyerResult']){
      const result=find('#'+id);
      bind(surface,result,result,()=>result.style.display==='block',null,id);
    }
  } else if(surface==='apartment'){
    const view=find('#view'), content=find('#content');
    if(view) bind(surface,view,find('#fixbar')||view,()=>view.classList.contains('detpad'));
    else if(content) bind(surface,content,content,()=>!content.hidden);
  } else if(surfaces.has(surface)){
    const result=find('#result'), guide=find('.v2-content-guide');
    const bottom=guide?.closest('details') || guide || find('details.sources') || find('section.basis');
    const embedded=location.pathname.includes('/renewal/');
    bind(surface,result,result,()=>embedded && surface==='monthly' ? !result.hidden : result.classList.contains('show'),bottom,embedded?'home_'+surface:surface);
  }
  const list = find('#list[aria-label="모집공고 목록"]');
  watch('home_housing', list, find('#retry'), () => !!list.querySelector('article.card'), { childList: true });
  const notices = find('.housing-index #housingLatest');
  watch('housing', notices, notices, () => !!notices.querySelector('a.housing-card'), { childList: true });
})();
