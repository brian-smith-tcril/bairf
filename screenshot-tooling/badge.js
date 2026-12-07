(() => {
  const wrapper = [...document.querySelectorAll('.pgn__data-table-wrapper')].find((w) => w.querySelector('.pgn__data-table-card-view .pgn__card'));
  if (!wrapper) { return { notReady: true }; }
  const probe = (parent, html) => {
    const holder = document.createElement('div');
    holder.innerHTML = html;
    parent.appendChild(holder);
    const size = getComputedStyle(holder.querySelector(".pgn__card-footer-text, .badge")).fontSize;
    holder.remove();
    return size;
  };
  const card = wrapper.querySelector('.pgn__data-table-card-view .pgn__card');
  const badge = '<span class="badge badge-light">probe</span>';
  const footerText = '<div class="pgn__card-footer horizontal"><div class="pgn__card-footer-text horizontal">probe</div></div>';
  return {
    inCardInsideCardView: { badge: probe(card, badge), footerText: probe(card, footerText) },
    inWrapperOutsideCardView: { badge: probe(wrapper, badge), footerText: probe(wrapper, footerText) },
    inBody: { badge: probe(document.body, badge), footerText: probe(document.body, footerText) },
  };
})()
