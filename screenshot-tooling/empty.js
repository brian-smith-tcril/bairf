(() => {
  const root = document.querySelector('[data-harness-root]');
  if (!root || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  if ([...document.querySelectorAll('link[rel=stylesheet]')].some((link) => !link.sheet)) { return { notReady: 'stylesheets' }; }
  const box = (el) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), width: Math.round(r.width), height: Math.round(r.height) }; };
  const sections = {};
  root.querySelectorAll('[data-harness]').forEach((section) => {
    const el = section.querySelector('.pgn__card, .bg-light-200');
    if (!el) { sections[section.dataset.harness] = { box: box(section) }; return; }
    const style = getComputedStyle(el);
    const top = el.getBoundingClientRect().top;
    const icon = el.querySelector('.pgn__icon');
    const text = [...el.querySelectorAll('h1, h2, h3, h4, p')].pop();
    const textStyle = getComputedStyle(text);
    const range = document.createRange(); range.selectNodeContents(text);
    const glyphs = range.getBoundingClientRect();
    sections[section.dataset.harness] = {
      section: box(section),
      heading: (() => { const h = section.querySelector('h1'); return h && { ...box(h), fontSize: getComputedStyle(h).fontSize }; })(),
      tag: el.tagName.toLowerCase(), className: el.className, ...box(el),
      background: style.backgroundColor, border: `${style.borderTopWidth} ${style.borderTopStyle} ${style.borderTopColor}`,
      radius: style.borderTopLeftRadius, shadow: style.boxShadow,
      icon: { ...box(icon), topInBox: Math.round(icon.getBoundingClientRect().top - top), color: getComputedStyle(icon).color },
      text: {
        tag: text.tagName.toLowerCase(), className: text.className, fontSize: textStyle.fontSize, fontWeight: textStyle.fontWeight,
        lineHeight: textStyle.lineHeight, marginBottom: textStyle.marginBottom, color: textStyle.color,
        topInBox: Math.round(text.getBoundingClientRect().top - top), bottomInBox: Math.round(text.getBoundingClientRect().bottom - top),
        glyphsWidth: Math.round(glyphs.width),
      },
    };
  });
  return { sections, clip: box(root) };
})()
