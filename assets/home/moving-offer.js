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
  const checked = '12월 16일';
  const products = {
    "tv": {
        "href": "https://link.coupang.com/a/jwi4Bl2lUq",
        "image": "https://image9.coupangcdn.com/image/affiliate/banner/b1c90489526a10914d0203eda1d8d499@2x.jpg",
        "name": "삼성 55인치 4K Crystal UHD TV",
        "detail": "벽걸이형 · 방문설치",
        "price": "585,000원"
    },
    "mat": {
        "href": "https://link.coupang.com/a/jw1XPOX336",
        "image": "https://thumbnail9.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/213106184456189-3078eb08-02fd-42a5-b9d2-5d00d03628c8.jpg",
        "name": "한일의료기 북극곰 탄소 전기요",
        "detail": "L · 135 × 180cm",
        "price": "28,900원"
    },
    "mist": {
        "href": "https://link.coupang.com/a/jw1Yux7Db2",
        "image": "https://thumbnail1.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/26159416953419-37907c07-742f-4851-af1e-1d2a176b996f.jpg",
        "name": "홈플래닛 초음파 가습기 4L",
        "detail": "RD210 · 화이트",
        "price": "23,690원"
    }
};
  const picks = {
    home: ['tv','mat','mist'], youth: ['mat','mist'], conversion: ['mist','mat'],
    monthly: ['tv','mist'], acquisition: ['tv','mist'], registration: ['tv','mat'],
    contribution: ['tv','mat'], brokerage: ['mat','mist'], apartment: ['tv','mist']
  };
  function node(tag, label) {
    const el = document.createElement(tag);
    if (label) el.textContent = label;
    return el;
  }
  function shop(key, placement) {
    const box = node('aside');
    box.dataset.rcShop = placement;
    box.setAttribute('aria-label','쿠팡 파트너스 제휴 광고');
    box.style.cssText = 'container-type:inline-size;box-sizing:border-box;width:100%;min-width:0;margin:16px auto;padding:14px;border:1px solid #d6dfe8;border-radius:13px;background:#fff;color:#0d1f3c;text-align:left;line-height:1.5;word-break:keep-all;overflow-wrap:anywhere;'+(key==='home'?'':'max-width:630px;');
    const head = node('div');
    head.style.cssText='display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:3px 12px';
    const title=node('strong','지금 눈여겨볼 만한 특가');
    title.style.cssText='font-size:15px;color:#0d1f3c;font-weight:700';
    const date=node('small',checked+' 가격 확인 · 판매 가격은 변동될 수 있습니다.');
    date.style.cssText='font-size:12px;color:#48586e';
    head.append(title,date);
    const disclosure=node('div','쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.');
    disclosure.style.cssText='margin:5px 0 10px;font-size:13px;color:#33445b';
    if(key==='home') disclosure.prepend('가전부터 생활용품까지, 가격과 실용성을 기준으로 골랐습니다.',node('br'));
    const grid=node('div');
    grid.className='rc-product-list';
    grid.style.cssText='display:grid;gap:8px;grid-template-columns:repeat('+picks[key].length+',minmax(0,1fr))';
    box.append(head,disclosure,grid);
    for(const id of picks[key]){
      const item=products[id], link=node('a'), img=node('img'), copy=node('span');
      link.href=item.href; link.target='_blank'; link.rel='sponsored noopener'; link.referrerPolicy='origin';
      link.style.cssText='box-sizing:border-box;min-width:0;display:grid;grid-template-columns:60px minmax(0,1fr);align-items:center;gap:10px;padding:10px;border:1px solid #e0e7ef;border-radius:10px;background:#f7f9fc;text-decoration:none;text-align:left;white-space:normal';
      img.alt=''; img.loading='lazy'; img.referrerPolicy='no-referrer'; img.src=item.image;
      img.style.cssText='display:block;width:60px;height:78px;object-fit:contain';
      copy.style.cssText='display:grid;gap:3px;min-width:0;color:#33445b;font-size:12px;line-height:1.4';
      const name=node('strong',item.name), price=node('b',item.price);
      name.style.cssText='font-size:15px;color:#0d1f3c;font-weight:700';
      price.style.cssText='font-size:16px;color:#a3262b;font-weight:700';
      copy.append(name,node('span',item.detail),price);
      link.append(img,copy); grid.append(link);
    }
    return box;
  }
  if (surface && picks[surface]) {
    const style=node('style');
    style.textContent='@container (max-width: 535px){[data-rc-shop] .rc-product-list{grid-template-columns:minmax(0,1fr)!important}} @container (max-width: 780px){[data-rc-shop="home"] .rc-product-list{grid-template-columns:minmax(0,1fr)!important}} [data-rc-shop][hidden],[data-moving-offer][hidden]{display:none!important} [data-rc-shop] a:focus-visible{outline:2px solid #1565c0;outline-offset:2px}';
    document.head.append(style);
  }
  function bind(key, target, anchor, ready, guide, placement=key) {
    if(!target || !anchor) return;
    let cards, moving;
    function sync(){
      const active=ready();
      if(active && !cards){
        cards=shop(key,placement);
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
    find('#compact-home .housing-line')?.after(shop('home','home'));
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
  } else if(picks[surface]){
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

