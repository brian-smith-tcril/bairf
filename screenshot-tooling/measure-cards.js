// Evaluated in the page: boxes of every catalog card on the home page, relative to the card.
(() => {
  const cards = [...document.querySelectorAll('[data-testid="course-card"], [data-testid="pathway-card"]')];
  if (cards.length < 5) { return { notReady: true, cards: cards.length }; }
  if (document.querySelector('.react-loading-skeleton')) { return { notReady: true, skeletons: true }; }
  const box = (el, origin) => {
    if (!el) { return null; }
    const r = el.getBoundingClientRect();
    return {
      top: +(r.top - origin.top).toFixed(2),
      bottom: +(r.bottom - origin.top).toFixed(2),
      left: +(r.left - origin.left).toFixed(2),
      right: +(r.right - origin.left).toFixed(2),
      height: +r.height.toFixed(2),
    };
  };
  const page = { top: -window.scrollY, left: -window.scrollX };
  const rows = cards.map((card) => {
    const origin = card.getBoundingClientRect();
    const wrapper = card.querySelector('.pgn__card-wrapper-image-cap');
    const img = card.querySelector('img.pgn__card-image-cap');
    const badge = card.querySelector('.badge');
    const org = card.querySelector('.micro');
    const title = card.querySelector('.pgn__card-header-title-sm');
    return {
      testid: card.dataset.testid,
      name: title ? title.textContent : null,
      cardHeight: +origin.height.toFixed(2),
      imageWrapper: box(wrapper, origin),
      img: img ? { src: img.getAttribute('src').slice(-40), complete: img.complete, naturalWidth: img.naturalWidth, box: box(img, origin) } : null,
      badge: badge ? { text: badge.textContent, box: box(badge, origin) } : null,
      org: org ? { text: org.textContent, box: box(org, origin) } : null,
      title: box(title, origin),
    };
  });
  const all = cards.map((c) => c.getBoundingClientRect());
  const pad = 16;
  const clip = {
    x: Math.max(0, Math.min(...all.map((r) => r.left)) + window.scrollX - pad),
    y: Math.max(0, Math.min(...all.map((r) => r.top)) + window.scrollY - pad),
    width: Math.max(...all.map((r) => r.right)) - Math.min(...all.map((r) => r.left)) + 2 * pad,
    height: Math.max(...all.map((r) => r.bottom)) - Math.min(...all.map((r) => r.top)) + 2 * pad,
  };
  const pathways = cards.filter((c) => c.dataset.testid === 'pathway-card').map((c) => c.getBoundingClientRect());
  const pathwayClip = pathways.length ? {
    x: Math.max(0, Math.min(...pathways.map((r) => r.left)) + window.scrollX - pad),
    y: Math.max(0, Math.min(...pathways.map((r) => r.top)) + window.scrollY - pad),
    width: Math.max(...pathways.map((r) => r.right)) - Math.min(...pathways.map((r) => r.left)) + 2 * pad,
    height: Math.max(...pathways.map((r) => r.bottom)) - Math.min(...pathways.map((r) => r.top)) + 2 * pad,
  } : null;
  return { rows, clip, pathwayClip, page };
})()
