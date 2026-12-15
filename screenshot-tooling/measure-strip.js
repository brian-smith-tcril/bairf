(() => {
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  if ([...document.querySelectorAll('link[rel=stylesheet]')].some((link) => !link.sheet)) { return { notReady: 'stylesheets' }; }
  const cards = [...document.querySelectorAll('.course-card')];
  if (!cards.length) { return { notReady: 'no card', href: location.href, text: document.body.innerText.slice(0, 300) }; }
  const round = (n) => Math.round(n * 100) / 100;
  const rect = (thing) => {
    if (!thing) { return null; }
    const b = thing.getBoundingClientRect();
    return { top: round(b.top + scrollY), left: round(b.left), right: round(b.right), width: round(b.width), height: round(b.height) };
  };
  const css = (el, props) => (el ? Object.fromEntries(props.map((p) => [p, getComputedStyle(el).getPropertyValue(p)])) : null);
  const textRect = (el) => {
    if (!el) { return null; }
    const range = document.createRange(); range.selectNodeContents(el); return rect(range);
  };
  return {
    viewport: { width: innerWidth, height: innerHeight },
    pageHeight: document.documentElement.scrollHeight,
    cards: cards.map((card) => {
      const strip = card.querySelector('.info-strip');
      const out = { card: rect(card), title: card.querySelector('h3, .h3') && css(card.querySelector('h3, .h3'), ['font-size']) };
      if (!strip) { return { ...out, strip: null }; }
      const container = strip.querySelector('.info-strip-container');
      const leadIn = strip.firstElementChild;
      const icon = leadIn.querySelector('.pgn__icon');
      const labels = [...container.querySelectorAll(':scope > .info-strip-label')];
      const more = container.querySelector('.info-strip-more');
      const trigger = container.querySelector('.info-strip-trigger');
      const badge = trigger && trigger.querySelector('.badge');
      const arrow = trigger && trigger.querySelector('.pgn__icon');
      return {
        ...out,
        strip: { rect: rect(strip), className: strip.className, style: css(strip, ['font-size', 'line-height', 'min-height', 'padding-top', 'padding-bottom', 'padding-left', 'padding-right']) },
        leadIn: { rect: rect(leadIn), text: textRect(leadIn.querySelector('span') || leadIn), style: css(leadIn, ['font-size', 'color']) },
        icon: icon && { rect: rect(icon), className: icon.className.baseVal || icon.className },
        container: { rect: rect(container), style: css(container, ['padding-top', 'padding-bottom']) },
        labels: labels.map((label) => ({ text: label.textContent.slice(0, 24), rect: rect(label), color: getComputedStyle(label.firstElementChild || label).color, bullet: getComputedStyle(label, '::before').content !== 'none' ? css(label, []) && { color: getComputedStyle(label, '::before').color, margin: getComputedStyle(label, '::before').marginLeft } : null })),
        more: more && { rect: rect(more), style: css(more, ['margin-left', 'padding-left', 'border-left-width', 'border-left-color']) },
        trigger: trigger && { rect: rect(trigger), className: trigger.className, style: css(trigger, ['font-size', 'line-height', 'padding-top', 'padding-left']) },
        badge: badge && { rect: rect(badge), style: css(badge, ['font-size']) },
        arrow: arrow && { rect: rect(arrow) },
      };
    }),
    popup: (() => {
      const tip = document.querySelector('.pgn__modal-popup__tooltip');
      if (!tip) { return null; }
      const items = [...tip.querySelectorAll('li')];
      return { rect: rect(tip), items: items.map((li) => ({ text: li.textContent.slice(0, 24), rect: rect(li), markerColor: getComputedStyle(li, '::marker').color, textColor: getComputedStyle(li.firstElementChild || li).color, fontSize: getComputedStyle(li).fontSize })) };
    })(),
  };
})()
