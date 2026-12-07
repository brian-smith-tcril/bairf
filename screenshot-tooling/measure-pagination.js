(() => {
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  const bar = document.querySelector('.course-list-heading-container');
  const nav = document.querySelector('.course-list-container .pagination');
  if (!bar || !nav) { return { notReady: 'no bar or no pagination', cards: document.querySelectorAll('.course-card').length }; }
  const dropdown = nav.querySelector('.dropdown');
  const target = dropdown || nav.querySelector('.page-item.active .page-link, .page-item.active .btn, .active');
  if (!target) { return { notReady: 'no pagination target', html: nav.outerHTML.slice(0, 300) }; }
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  const pageTop = target.getBoundingClientRect().top + scrollY;
  const desired = Math.round(pageTop - 20);   // would put the target 20px from the top of the window
  window.scrollTo(0, Math.min(desired, maxScroll));
  const b = bar.getBoundingClientRect(); const t = target.getBoundingClientRect();
  const c = document.querySelector('.course-list-container').getBoundingClientRect();
  const overlap = t.top < b.bottom && t.bottom > b.top && t.left < b.right && t.right > b.left;
  const el = document.elementFromPoint(t.left + t.width / 2, Math.max(t.top + 4, Math.min(t.bottom - 4, (Math.max(t.top, b.top) + Math.min(t.bottom, b.bottom)) / 2)));
  const top = !el ? 'none' : bar.contains(el) ? 'BAR' : nav.contains(el) ? 'PAGINATION' : 'OTHER';
  const r = (x) => ({ top: Math.round(x.top), bottom: Math.round(x.bottom) });
  return {
    window: innerWidth + 'x' + innerHeight, variant: nav.parentElement.className || nav.className,
    target: (dropdown ? 'dropdown' : 'active page button') + ' ' + target.tagName.toLowerCase() + '.' + String(target.className).split(/\s+/).slice(0, 3).join('.'),
    targetZIndex: getComputedStyle(target).zIndex, targetPosition: getComputedStyle(target).position, barZIndex: getComputedStyle(bar).zIndex,
    maxScroll: Math.round(maxScroll), scrollNeeded: desired, canScrollThatFar: desired <= maxScroll, scrollY: Math.round(scrollY),
    pageBelowListEnd: Math.round(document.documentElement.scrollHeight - (c.bottom + scrollY)),
    bar: r(b), paginationTarget: r(t), listContainerBottom: Math.round(c.bottom),
    targetOverlapsBarBox: overlap, topmostWhereTheyOverlap: overlap ? top : 'no overlap',
  };
})()
