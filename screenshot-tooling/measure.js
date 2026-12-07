(() => {
  const FIXED_IMAGE = 'https://picsum.photos/id/1015/360/200';
  const wrappers = [...document.querySelectorAll('.pgn__data-table-wrapper')];
  const cardWrapper = wrappers.find((w) => w.querySelector('.pgn__data-table-card-view .pgn__card'));
  if (!cardWrapper || !document.fonts || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  const index = Number(new URLSearchParams(location.hash.slice(1)).get('w') || wrappers.indexOf(cardWrapper));
  const target = wrappers[index];
  const images = [...target.querySelectorAll('img')];
  // The sample card asks picsum for a random picture; pin one so two runs show the same image.
  const unpinned = images.filter((img) => img.getAttribute('src') !== FIXED_IMAGE);
  if (unpinned.length) {
    unpinned.forEach((img) => { img.loading = 'eager'; img.setAttribute('src', FIXED_IMAGE); });
    return { notReady: 'images pinned' };
  }
  if (images.some((img) => !img.complete || !img.naturalHeight)) { return { notReady: 'images loading' }; }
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
  const r = target.getBoundingClientRect();
  const pad = 16;
  return {
    index,
    images: images.length,
    wrapperFontSize: getComputedStyle(target).fontSize,
    cardViewFontSize: target.querySelector('.pgn__data-table-card-view') ? getComputedStyle(target.querySelector('.pgn__data-table-card-view')).fontSize : null,
    sizes,
    wrapperHeight: r.height,
    clip: { x: Math.max(0, r.left + scrollX - pad), y: r.top + scrollY - pad, width: r.width + pad * 2, height: r.height + pad * 2 },
  };
})()
