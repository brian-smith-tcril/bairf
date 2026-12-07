(async () => {
  if (window.__menu) { return window.__menu; }
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  const bar = document.querySelector('.course-list-heading-container');
  const button = bar && bar.querySelector('#course-filter-controls button');
  if (!button || !document.querySelector('.course-card')) { return { notReady: 'no bar or card' }; }
  window.scrollTo(0, 700);
  await new Promise((r) => { setTimeout(r, 400); });
  button.click();
  await new Promise((r) => { setTimeout(r, 600); });
  const card = document.querySelector('#course-filter-controls-card');
  const r = (el) => { const b = el.getBoundingClientRect(); return { left: Math.round(b.left), right: Math.round(b.right), top: Math.round(b.top), bottom: Math.round(b.bottom) }; };
  window.__menu = {
    container: { rect: { top: 0 } }, stuck: bar.classList.contains('pgn__sticky-shadow'), window: innerWidth,
    refine: r(button), menu: card ? r(card) : 'the menu did not open',
    menuInsideWindow: card ? (r(card).left >= 0 && r(card).right <= innerWidth) : false,
    menuRightMinusRefineRight: card ? r(card).right - r(button).right : null,
    menuTopMinusRefineBottom: card ? r(card).top - r(button).bottom : null,
  };
  return window.__menu;
})()
