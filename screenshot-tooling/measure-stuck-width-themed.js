(() => {
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  const params = new URLSearchParams(location.hash.slice(1));
  if (params.get('rtl') && document.documentElement.dir !== 'rtl') { document.documentElement.dir = 'rtl'; return { notReady: 'switched to rtl' }; }
  const theme = params.get('theme');
  const themes = {
    // a theme that gives the main column three quarters of the row
    split93: '@media (min-width: 1200px) { .main-column.with-sidebar { flex: 0 0 75%; max-width: 75%; } .sidebar-column { flex: 0 0 25%; max-width: 25%; } }',
    // a theme that hides the sidebar and lets the course list use the full row
    nosidebar: '.sidebar-column { display: none; } .main-column.with-sidebar { flex: 0 0 100%; max-width: 100%; }',
  };
  if (theme && !document.querySelector('#harness-theme')) {
    const style = document.createElement('style'); style.id = 'harness-theme'; style.textContent = themes[theme];
    document.head.appendChild(style);
    return { notReady: 'theme injected' };
  }
  const bar = document.querySelector('.course-list-heading-container');
  const main = document.querySelector('.main-column'); const side = document.querySelector('.sidebar-column');
  const card = document.querySelector('.course-card');
  if (!bar || !main || !side || !card) { return { notReady: 'layout not there' }; }
  const r = (el) => { const b = el.getBoundingClientRect(); return { left: Math.round(b.left * 100) / 100, right: Math.round(b.right * 100) / 100, width: Math.round(b.width * 100) / 100, top: Math.round(b.top) }; };
  const px = (el, prop) => parseFloat(getComputedStyle(el)[prop]);
  const rtl = getComputedStyle(document.documentElement).direction === 'rtl';
  const button = bar.querySelector('#course-filter-controls button');
  const heading = bar.firstElementChild;
  const b = r(bar); const s = r(side); const m = r(main); const k = r(card); const btn = r(button); const h = r(heading);
  const sideHidden = getComputedStyle(side).display === 'none';
  const sideContentOuterEdge = rtl ? s.left + px(side, 'paddingLeft') : s.right - px(side, 'paddingRight');
  const refineOuterEdge = rtl ? btn.left : btn.right;
  const headingInnerEdge = rtl ? h.right : h.left;
  const cardInnerEdge = rtl ? k.right : k.left;
  return {
    container: { rect: { top: b.top } },
    window: innerWidth, direction: rtl ? 'rtl' : 'ltr', stuck: bar.classList.contains('pgn__sticky-shadow'),
    sidebarBesideMain: Math.abs(s.top - m.top) < 5 || s.left >= m.right - 1 || s.right <= m.left + 1,
    mainColumn: { left: m.left, right: m.right, width: m.width, padL: px(main, 'paddingLeft'), padR: px(main, 'paddingRight') },
    sidebarColumn: { left: s.left, right: s.right, width: s.width, padL: px(side, 'paddingLeft'), padR: px(side, 'paddingRight') },
    bar: { left: b.left, right: b.right, width: b.width },
    refineEdgeMinusSidebarContentEdge: Math.round((refineOuterEdge - sideContentOuterEdge) * 100) / 100,
    headingEdgeMinusCardEdge: Math.round((headingInnerEdge - cardInnerEdge) * 100) / 100,
    horizontalOverflow: document.documentElement.scrollWidth - innerWidth,
    theme: theme || 'none', sidebarHidden: sideHidden,
    refine: { left: btn.left, right: btn.right },
    refineRightMinusWindowRight: Math.round((btn.right - innerWidth) * 100) / 100,
    refineRightMinusMainContentRight: Math.round((btn.right - (m.right - px(main, 'paddingRight'))) * 100) / 100,
    refineWhatIsAtItsCentre: (() => { const el = document.elementFromPoint((btn.left + btn.right) / 2, 30); return el ? (button.contains(el) ? 'the Refine button' : el.tagName.toLowerCase() + '.' + String(el.className).split(/\s+/)[0]) : 'nothing (outside the window)'; })(),
  };
})()
