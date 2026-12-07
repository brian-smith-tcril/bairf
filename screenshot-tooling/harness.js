(() => {
  const name = new URLSearchParams(location.hash.slice(1)).get('h');
  const section = document.querySelector(`[data-harness="${name}"]`);
  const target = section && section.querySelector('.pgn__data-table-wrapper');
  if (!target || !target.querySelector('.pgn__data-table-card-view .pgn__card') || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  if ([...target.querySelectorAll('img')].some((img) => !img.complete)) { return { notReady: 'images' }; }
  if ([...document.querySelectorAll('link[rel=stylesheet]')].some((link) => !link.sheet)) { return { notReady: 'stylesheets' }; }
  const sizes = {};
  const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const text = walker.currentNode.textContent.trim();
    const el = walker.currentNode.parentElement;
    if (!text || !el.getClientRects().length) { continue; }
    const cls = typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).join('.') : '';
    const key = el.tagName.toLowerCase() + cls + ' = ' + getComputedStyle(el).fontSize;
    if (!sizes[key]) { sizes[key] = text.slice(0, 40); }
  }
  const cardView = target.querySelector('.pgn__data-table-card-view');
  const rule = [...document.styleSheets].flatMap((sheet) => { try { return [...sheet.cssRules]; } catch (e) { return []; } })
    .flatMap((r) => (r.cssRules ? [r, ...r.cssRules] : [r]))
    .filter((r) => r.selectorText === '.pgn__data-table-card-view').map((r) => r.cssText);
  const r = section.getBoundingClientRect();
  return {
    name,
    wrapperFontSize: getComputedStyle(target).fontSize,
    cardViewFontSize: getComputedStyle(cardView).fontSize,
    cardViewRule: rule,
    cards: cardView.querySelectorAll('.pgn__card').length,
    sizes,
    sectionHeight: r.height,
    clip: { x: 0, y: r.top + scrollY, width: Math.min(r.width, 1280), height: r.height },
  };
})()
