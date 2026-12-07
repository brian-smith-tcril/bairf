(() => {
  const mode = new URLSearchParams(location.hash.slice(1)).get('m') || 'cardview';
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  if ([...document.querySelectorAll('link[rel=stylesheet]')].some((link) => !link.sheet)) { return { notReady: 'stylesheets' }; }
  let target;
  if (mode === 'cardview') {
    target = [...document.querySelectorAll('.pgn__data-table-wrapper')].find((w) => w.querySelector('.pgn__data-table-card-view .pgn__card:not(.pgn__card-is-loading)'));
  } else {
    // A group of cards that is not inside a DataTable.
    const card = [...document.querySelectorAll('.pgn__card')].find((c) => !c.closest('.pgn__data-table-wrapper'));
    target = card && (card.closest('.pgn__card-grid') || card.parentElement.parentElement);
  }
  if (!target) { return { notReady: `no ${mode} target` }; }
  if ([...target.querySelectorAll('img')].some((img) => !img.complete)) { return { notReady: 'images' }; }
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
  const flatten = (rules) => [...rules].flatMap((r) => (r.cssRules ? [r, ...flatten(r.cssRules)] : [r]));
  const rule = [...document.styleSheets].flatMap((sheet) => { try { return flatten(sheet.cssRules); } catch (e) { return []; } })
    .filter((r) => r.selectorText === '.pgn__data-table-card-view').map((r) => r.cssText);
  const cardView = target.querySelector('.pgn__data-table-card-view');
  const box = (target.closest('[data-harness]') || target).getBoundingClientRect();
  const pad = 16;
  return {
    mode,
    path: location.pathname,
    wrapperFontSize: mode === 'cardview' ? getComputedStyle(target).fontSize : null,
    cardViewFontSize: cardView ? getComputedStyle(cardView).fontSize : null,
    cardViewRule: rule,
    cards: target.querySelectorAll('.pgn__card').length,
    sizes,
    height: box.height,
    clip: { x: Math.max(0, box.left + scrollX - pad), y: Math.max(0, box.top + scrollY - pad), width: box.width + pad * 2, height: box.height + pad * 2 },
  };
})()
