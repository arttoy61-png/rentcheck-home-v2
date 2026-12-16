// A result is always shown by the calculator itself. This optional offer never changes calculation or navigation.
(() => {
  const homeScreen = document.querySelector('#youth-screen');
  const root = homeScreen || document.querySelector('body[data-tool-id="youth-score"]');
  if (!root) return;
  const find = selector => root.querySelector(selector);
  const trigger = find(homeScreen ? '#ys-input button[data-step="result"]' : '#showBtn');
  const result = find(homeScreen ? '#ys-result' : '#modalBg');
  const proof = find(homeScreen ? '#ys-sh' : '#mScore');
  const reset = find(homeScreen ? '#ys-reset' : '#resetBtn');
  if (!trigger || !result || !proof || !reset) return;

  const storageKey = 'rentcheck:completed-youth-calculations';
  const visible = () => homeScreen ? !root.hidden && !result.hidden : result.classList.contains('on');
  let localCount = 0;
  let waiting = false;
  let offer;

  function countResult() {
    try {
      const previous = sessionStorage.getItem(storageKey);
      if (previous === '1' || previous === '2') localCount = Math.max(localCount, Number(previous));
    } catch { /* Continue with in-page count if storage cannot be read. */ }
    localCount = Math.min(localCount + 1, 2);
    try { sessionStorage.setItem(storageKey, String(localCount)); }
    catch { /* The in-page count is still valid. */ }
    return localCount;
  }

  function syncVisibility() {
    if (offer) offer.hidden = !visible();
  }

  function mount() {
    if (offer) return;
    offer = document.createElement('aside');
    offer.dataset.youthTvOffer = homeScreen ? 'home_youth' : 'youth';
    offer.setAttribute('aria-label', '제휴 광고 · 쿠팡 파트너스');
    offer.style.cssText = 'box-sizing:border-box;max-width:630px;margin:28px auto 14px;padding:14px;border:1px solid #d6dfe8;border-radius:13px;background:#fff;color:#33445b;text-align:left;line-height:1.6;word-break:keep-all;overflow-wrap:anywhere';
    offer.innerHTML = `
      <p style="margin:0 0 3px;font-size:14px;color:#0d1f3c"><strong>제휴 광고 · 쿠팡 파트너스</strong></p>
      <p style="margin:0 0 10px;font-size:14px">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p>
      <div style="box-sizing:border-box;display:grid;grid-template-columns:76px minmax(0,1fr);align-items:center;gap:12px;max-width:600px;margin:auto;padding:8px 10px;border:1px solid #d6dfe8;border-radius:10px;background:#f7f9fc;color:#0d1f3c">
        <img src="https://image9.coupangcdn.com/image/affiliate/banner/b1c90489526a10914d0203eda1d8d499@2x.jpg" alt="" width="120" height="240" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="display:block;width:76px;height:auto;aspect-ratio:1/2;object-fit:contain">
        <div style="min-width:0"><strong style="display:block;font-size:16px;line-height:1.4">삼성 55인치 4K Crystal UHD TV</strong><span style="display:block;margin-top:4px;color:#33445b;font-size:13px">벽걸이형 · 방문설치</span>
          <a href="https://link.coupang.com/a/jwi4Bl2lUq" target="_blank" rel="sponsored noopener" referrerpolicy="origin" style="display:inline-flex;align-items:center;min-height:44px;margin-top:6px;color:#0d1f3c;font-size:14px;font-weight:700;text-decoration:underline;text-underline-offset:3px">쿠팡에서 상품 보기 (새 창)</a>
        </div>
      </div>`;
    const existingCpa = find(homeScreen ? '[data-moving-offer="home_youth"]' : '[data-moving-offer="youth"]');
    (existingCpa || (homeScreen ? result : reset)).after(offer);
  }

  // The calculator's own click handler validates inputs. Count only a trusted result-button click
  // that changes the existing result from hidden to shown and produces calculator output.
  trigger.addEventListener('click', event => {
    if (!event.isTrusted || waiting || trigger.disabled || visible() || (homeScreen && root.hidden)) return;
    waiting = true;
    setTimeout(() => {
      waiting = false;
      if (!visible() || !proof.textContent.trim()) return;
      if (countResult() >= 2) mount();
      syncVisibility();
    }, 0);
  }, { capture: true, passive: true });

  const observer = new MutationObserver(syncVisibility);
  observer.observe(result, { attributes:true, attributeFilter:[homeScreen ? 'hidden' : 'class'] });
  if (homeScreen) observer.observe(root, { attributes:true, attributeFilter:['hidden'] });
})();
