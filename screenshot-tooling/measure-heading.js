(() => {
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  if ([...document.querySelectorAll('link[rel=stylesheet]')].some((link) => !link.sheet)) { return { notReady: 'stylesheets' }; }
  const container = document.querySelector('.course-list-heading-container');
  const card = document.querySelector('.course-card');
  if (!container || !card) {
    return { notReady: 'no heading container or card', href: location.href, text: document.body.innerText.slice(0, 300) };
  }
  const round = (n) => Math.round(n * 100) / 100;
  const rect = (thing) => {
    if (!thing) { return null; }
    const b = thing.getBoundingClientRect();
    return { top: round(b.top), bottom: round(b.bottom), left: round(b.left), right: round(b.right), width: round(b.width), height: round(b.height) };
  };
  const style = (el, props) => (el ? Object.fromEntries(props.map((p) => [p, getComputedStyle(el).getPropertyValue(p)])) : null);

  // The heading is master's h2.course-list-title, or the PR's Stack (first child of the container).
  const heading = container.querySelector('.course-list-title') || container.firstElementChild;
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  let textNode = null;
  while (walker.nextNode()) { if (walker.currentNode.textContent.trim()) { textNode = walker.currentNode; break; } }
  const range = document.createRange();
  if (textNode) { range.selectNodeContents(textNode); }
  const button = container.querySelector('#course-filter-controls button');
  const controls = container.querySelector('.course-filter-controls-container');
  const title = document.querySelector('.dashboard-title');
  const icon = heading.querySelector('svg');
  const mainColumn = container.closest('.main-column, .course-list-column, [class*="col"]');

  const textParent = textNode ? textNode.parentElement : null;
  const iconBox = icon ? icon.closest('.pgn__icon') || icon : null;
  const centre = (r) => (r.top + r.bottom) / 2;
  const c = rect(container); const k = rect(card); const b = rect(button); const h = rect(heading); const t = textNode ? rect(range) : null;
  return {
    viewport: { width: innerWidth, height: innerHeight, scrollY: round(scrollY) },
    horizontalOverflow: document.documentElement.scrollWidth - innerWidth,
    stuckClass: container.classList.contains('pgn__sticky-shadow'),
    container: { tag: container.tagName, className: container.className, rect: c, style: style(container, ['display', 'flex-direction', 'flex-wrap', 'position', 'margin-bottom', 'padding-top', 'padding-bottom', 'box-shadow']) },
    heading: { tag: heading.tagName, className: heading.className, text: textNode && textNode.textContent.trim(), rect: h, textRect: t, style: style(heading, ['font-size', 'line-height', 'margin-top', 'margin-bottom', 'margin-left', 'color']) },
    icon: icon ? { rect: rect(icon), color: getComputedStyle(icon).color } : null,
    controls: { rect: rect(controls), className: controls && controls.className },
    button: { rect: b, text: button && button.textContent.trim() },
    dashboardTitle: title ? { tag: title.tagName, text: title.textContent.trim(), rect: rect(title) } : null,
    firstCard: k,
    mainColumn: mainColumn ? { className: mainColumn.className, rect: rect(mainColumn) } : null,
    textParent: textParent ? { tag: textParent.tagName, className: textParent.className, rect: rect(textParent), style: style(textParent, ['font-size', 'font-weight', 'line-height', 'margin-top', 'margin-bottom', 'color']) } : null,
    iconBox: iconBox ? { rect: rect(iconBox), color: getComputedStyle(iconBox).color } : null,
    headings: [...document.querySelectorAll('main h1, main h2, main h3, main h4')].slice(0, 4).map((el) => el.tagName + ': ' + el.textContent.trim().slice(0, 30)),
    centres: {
      textMinusButton: (textNode && button) ? round(centre(rect(range)) - centre(rect(button))) : null,
      iconMinusButton: (iconBox && button) ? round(centre(rect(iconBox)) - centre(rect(button))) : null,
      textMinusIcon: (textNode && iconBox) ? round(centre(rect(range)) - centre(rect(iconBox))) : null,
    },
    gaps: {
      containerBottomToCard: round(k.top - c.bottom),
      buttonBottomToCard: b ? round(k.top - b.bottom) : null,
      headingBoxBottomToCard: round(k.top - h.bottom),
      headingTextBottomToCard: t ? round(k.top - t.bottom) : null,
      textCentreMinusButtonCentre: (t && b) ? round((t.top + t.bottom) / 2 - (b.top + b.bottom) / 2) : null,
      headingLeftMinusCardLeft: round((icon ? rect(icon).left : (t ? t.left : h.left)) - k.left),
      buttonRightMinusCardRight: b ? round(b.right - k.right) : null,
      titleBottomToContainerTop: title ? round(c.top - rect(title).bottom) : null,
    },
  };
})()
