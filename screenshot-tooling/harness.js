(() => {
  const root = document.querySelector('[data-harness-root]');
  if (!root || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  if ([...document.querySelectorAll('link[rel=stylesheet]')].some((link) => !link.sheet)) { return { notReady: 'stylesheets' }; }
  const box = (el) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), width: Math.round(r.width), height: Math.round(r.height) }; };
  const sections = {};
  root.querySelectorAll('[data-harness]').forEach((section) => {
    const cols = [...section.querySelectorAll('.row > div')];
    sections[section.dataset.harness] = {
      box: box(section),
      cards: cols.map((col) => {
        const card = col.firstElementChild;
        const style = getComputedStyle(card);
        const button = card.querySelector('.btn');
        return {
          tag: card.tagName.toLowerCase(), className: card.className, ...box(card),
          background: style.backgroundColor, border: `${style.borderTopWidth} ${style.borderTopStyle} ${style.borderTopColor}`,
          radius: style.borderTopLeftRadius, shadow: style.boxShadow,
          button: button && { ...box(button), fontSize: getComputedStyle(button).fontSize },
          text: (() => {
            const out = [];
            const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) {
              const t = walker.currentNode.textContent.trim(); const el = walker.currentNode.parentElement;
              if (!t) { continue; }
              const st = getComputedStyle(el); const r = el.getBoundingClientRect();
              out.push(`${t.slice(0, 24)} | ${st.fontSize} ${st.fontWeight} ${st.color} | top ${Math.round(r.top - card.getBoundingClientRect().top)}`);
            }
            return out;
          })(),
        };
      }),
    };
  });
  return { sections, clip: box(root) };
})()
