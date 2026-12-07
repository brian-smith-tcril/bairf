(() => {
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  const container = document.querySelector('.course-list-heading-container');
  const cards = [...document.querySelectorAll('.course-card')];
  if (!container || !cards.length) { return { notReady: 'no heading container or card' }; }
  const c = container.getBoundingClientRect();
  const describe = (el) => {
    if (!el) { return null; }
    const inBar = container.contains(el);
    const card = el.closest('.course-card');
    const cls = typeof el.className === 'string' ? el.className : (el.className && el.className.baseVal) || '';
    return `${inBar ? 'BAR' : card ? 'CARD' : 'OTHER'}: ${el.tagName.toLowerCase()}${cls ? '.' + cls.trim().split(/\s+/).slice(0, 3).join('.') : ''}`;
  };
  // Sample a grid of points inside the bar's box and say what is on top at each.
  const xs = [40, 80, 150, 250, 330, 450, 600, 760, 860, 900];
  const ys = [6, 18, 30, 42, 54];
  const counts = {}; const examples = {};
  ys.forEach((dy) => xs.forEach((x) => {
    const d = describe(document.elementFromPoint(x, c.top + dy));
    const kind = d ? d.split(':')[0] : 'none';
    counts[kind] = (counts[kind] || 0) + 1;
    if (d && kind !== 'BAR') { examples[d] = (examples[d] || 0) + 1; }
  }));
  const under = cards.filter((k) => { const r = k.getBoundingClientRect(); return r.top < c.bottom && r.bottom > c.top; }).length;
  return {
    container: { rect: { top: c.top } }, scrollY: Math.round(scrollY), stuckClass: container.classList.contains('pgn__sticky-shadow'),
    barTop: Math.round(c.top), barZIndex: getComputedStyle(container).zIndex,
    cardsOverlappingBarBox: under, topmostAtSamplePoints: counts, notBarExamples: examples,
  };
})()
