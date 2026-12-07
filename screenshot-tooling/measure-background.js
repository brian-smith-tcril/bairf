(() => {
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  const bar = document.querySelector('.course-list-heading-container');
  const card = document.querySelector('.course-card');
  if (!bar || !card) { return { notReady: 'no bar or card' }; }
  if (!document.querySelector('#harness-tint')) {
    // Stand in for a theme that changes the page background.
    const style = document.createElement('style'); style.id = 'harness-tint';
    style.textContent = ':root { --pgn-color-body-bg: #cfe3f7; }';
    document.head.appendChild(style);
  }
  const stuck = new URLSearchParams(location.hash.slice(1)).get('stuck');
  if (stuck) { window.scrollTo(0, 700); }
  const before = getComputedStyle(bar, '::before');
  return {
    container: { rect: { top: bar.getBoundingClientRect().top } },
    scrollY: Math.round(scrollY), stuckClass: bar.classList.contains('pgn__sticky-shadow'),
    pageBackground: getComputedStyle(document.body).backgroundColor,
    barBackground: getComputedStyle(bar).backgroundColor,
    bandBackground: before.content === 'none' ? 'no ::before' : before.backgroundColor,
  };
})()
