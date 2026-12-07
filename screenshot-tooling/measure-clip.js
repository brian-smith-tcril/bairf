(async () => {
  if (window.__clip) { return window.__clip; }
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  const root = document.querySelector('#learnerdashboardroot');
  const bar = document.querySelector('.course-list-heading-container');
  const card = document.querySelector('.course-card');
  if (!root || !bar || !card) { return { notReady: 'not there' }; }
  const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
  const r = (el) => { const b = el.getBoundingClientRect(); return { left: Math.round(b.left), right: Math.round(b.right), top: Math.round(b.top), bottom: Math.round(b.bottom) }; };
  const rootRect = r(root);
  const out = {
    container: { rect: { top: 0 } }, window: innerWidth + 'x' + innerHeight,
    rootOverflowX: getComputedStyle(root).overflowX,
    root: rootRect, rootSpansWindow: rootRect.left === 0 && rootRect.right === innerWidth,
    notStuck: { pageSidewaysOverflow: document.documentElement.scrollWidth - innerWidth, rootScrollWidthMinusClientWidth: root.scrollWidth - root.clientWidth },
  };
  // Widest things inside the root while nothing is stuck: anything already past its edges?
  const past = [...root.querySelectorAll('*')].filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && (b.right > rootRect.right + 0.5 || b.left < rootRect.left - 0.5); });
  out.notStuck.elementsPastTheRootEdges = past.slice(0, 5).map((el) => el.tagName.toLowerCase() + '.' + String(el.className).split(/\s+/).slice(0, 2).join('.'));
  // Open the Refine menu (not stuck) and see whether it stays inside the root.
  const refine = bar.querySelector('#course-filter-controls button');
  refine.click(); await wait(600);
  const menu = document.querySelector('#course-filter-controls-card') || document.querySelector('.pgn__sheet-component');
  out.refineMenu = menu ? { kind: menu.id || 'sheet', rect: r(menu), position: getComputedStyle(menu.closest('.pgn__sheet-component') || menu).position, insideRoot: r(menu).left >= rootRect.left && r(menu).right <= rootRect.right, insideRootElement: root.contains(menu) } : 'did not open';
  document.body.click(); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await wait(400);
  // Open the first course card's menu.
  const toggle = card.querySelector('.dropdown-toggle, [id*="course-actions"], button[aria-haspopup]');
  if (toggle) {
    toggle.click(); await wait(600);
    const dd = document.querySelector('.dropdown-menu.show');
    out.cardMenu = dd ? { rect: r(dd), insideRoot: r(dd).left >= rootRect.left && r(dd).right <= rootRect.right, insideRootElement: root.contains(dd) } : 'did not open';
  } else { out.cardMenu = 'no toggle found'; }
  window.__clip = out;
  return out;
})()
