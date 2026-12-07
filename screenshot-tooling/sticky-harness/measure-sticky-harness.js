(() => {
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  const box = document.querySelector('#sticky-harness');
  const sticky = box && box.querySelector('.pgn__sticky');
  const cards = box ? [...box.querySelectorAll('.pgn__card')] : [];
  if (!sticky || cards.length < 4) { return { notReady: 'no harness', href: location.href, text: document.body.innerText.slice(0, 200) }; }
  const fix = new URLSearchParams(location.hash.slice(1)).get('fix');
  if (fix && !document.querySelector('#harness-fix')) {
    const style = document.createElement('style'); style.id = 'harness-fix';
    style.textContent = '.pgn__sticky { z-index: var(--pgn-elevation-zindex-sticky); }';
    document.head.appendChild(style);
  }
  box.scrollTop = 60;   // a card's top edge is now under the sticky element
  const s = sticky.getBoundingClientRect();
  const counts = { STICKY: 0, CARD: 0, OTHER: 0 }; const examples = {};
  [0.1, 0.3, 0.5, 0.7, 0.9].forEach((fy) => [0.05, 0.2, 0.4, 0.6, 0.8, 0.95].forEach((fx) => {
    const el = document.elementFromPoint(s.left + s.width * fx, s.top + s.height * fy);
    const kind = el && sticky.contains(el) ? 'STICKY' : el && el.closest('.pgn__card') ? 'CARD' : 'OTHER';
    counts[kind] += 1;
    if (kind !== 'STICKY' && el) { const k = el.tagName.toLowerCase() + '.' + String(el.className).split(/\s+/)[0]; examples[k] = (examples[k] || 0) + 1; }
  }));
  const under = cards.filter((c) => { const r = c.getBoundingClientRect(); return r.top < s.bottom && r.bottom > s.top; }).length;
  return {
    fix: !!fix, stickyClass: sticky.className, stickyPosition: getComputedStyle(sticky).position, stickyZIndex: getComputedStyle(sticky).zIndex,
    cardPosition: getComputedStyle(cards[0]).position, cardZIndex: getComputedStyle(cards[0]).zIndex, cardClass: cards[0].className,
    scrollTop: box.scrollTop, stickyBox: { top: Math.round(s.top), height: Math.round(s.height) }, cardsOverlappingStickyBox: under,
    topmostAt30Points: counts, notStickyExamples: examples,
    clip: (() => { const b = box.getBoundingClientRect(); return { x: b.left - 8, y: b.top + scrollY - 8, width: b.width + 16, height: b.height + 16 }; })(),
  };
})()
