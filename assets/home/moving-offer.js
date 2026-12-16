// One optional card per surface. The campaign never receives calculator fields.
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
        ${placement === "home" ? '<span style="display:block;padding:7px 1px 0;color:#0d1f3c;font-size:14px;font-weight:700;line-height:1.5">원룸·투룸 이사비, 내 조건으로 견적 보기 (새 창)</span>' : ""}
      </a>
    `;
    const link = offer.querySelector('a');
    const banner = offer.querySelector('img');
    banner.addEventListener('error', () => offer.remove(), { once: true });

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

  const byClass = { attributes: true, attributeFilter: ['class'] };
  const home = find('#compact-home .housing-line');
  if (home) {
    mount(home, 'home');
    const score = find('#ys-result');
    watch('home_youth', score, score, () => !score.hidden,
      { attributes: true, attributeFilter: ['hidden'] });
  }

  const modal = find('body[data-tool-id="youth-score"] #modalBg');
  watch('youth', modal, find('#modalBg #resetBtn'), () => modal.classList.contains('on'), byClass);

  const embedded = find('body[data-tool="rent-conversion"] #result');
  const result = embedded || find('body[data-tool-id="rent-conversion"] #result');
  const nav = find('#result + .v2-result-next');
  watch(embedded ? 'home_conversion' : 'conversion', result, nav || result,
    () => result.classList.contains('show'), byClass);

  const list = find('#list[aria-label="모집공고 목록"]');
  watch('home_housing', list, find('#retry'), () => !!list.querySelector('article.card'), { childList: true });
  const notices = find('.housing-index #housingLatest');
  watch('housing', notices, notices, () => !!notices.querySelector('a.housing-card'), { childList: true });
})();

