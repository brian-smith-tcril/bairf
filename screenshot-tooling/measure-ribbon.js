(() => {
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  const bar = document.querySelector('.course-list-heading-container');
  const ribbons = [...document.querySelectorAll('.course-card-verify-ribbon-container > img')];
  if (!bar || !ribbons.length) { return { notReady: 'no bar or no ribbon', text: document.body.innerText.slice(0, 200) }; }
  if ([...document.querySelectorAll('.course-card img')].some((img) => !img.complete)) { return { notReady: 'images' }; }
  // Scroll so the first card's ribbon is inside the stuck bar's box.
  const first = ribbons[0];
  const pageTop = first.getBoundingClientRect().top + scrollY;
  const barHeight = bar.getBoundingClientRect().height;
  window.scrollTo(0, Math.round(pageTop - (barHeight - first.getBoundingClientRect().height) / 2));
  const b = bar.getBoundingClientRect(); const r = first.getBoundingClientRect();
  const strip = first.parentElement.getBoundingClientRect();
  const at = (x, y) => { const el = document.elementFromPoint(x, y); return !el ? 'none' : bar.contains(el) ? 'BAR' : el === first ? 'RIBBON' : el.closest('.course-card-verify-ribbon-container') ? 'VERIFIED STRIP' : el.closest('.course-card') ? 'CARD' : 'OTHER'; };
  const points = [[0.5, 0.5], [0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]].map(([fx, fy]) => at(r.left + r.width * fx, r.top + r.height * fy));
  return {
    scrollY: Math.round(scrollY), barStuck: bar.classList.contains('pgn__sticky-shadow'), barZIndex: getComputedStyle(bar).zIndex,
    bar: { top: Math.round(b.top), bottom: Math.round(b.bottom) },
    ribbon: { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), zIndex: getComputedStyle(first).zIndex },
    ribbonInsideBarBox: r.top >= b.top && r.bottom <= b.bottom,
    topmostAtFivePointsOnTheRibbon: points,
    topmostAtStripCentre: at(strip.left + strip.width / 3, strip.top + strip.height / 2),
  };
})()
