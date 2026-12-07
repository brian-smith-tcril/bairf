(async () => {
  if (window.__stuckFrames) { return window.__stuckFrames; }
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  const bar = document.querySelector('.course-list-heading-container');
  if (!bar || !document.querySelector('.course-card')) { return { notReady: 'no bar or card' }; }
  const frame = () => new Promise((resolve) => { requestAnimationFrame(resolve); });
  const runs = [];
  for (const jump of [300, 1200]) {
    window.scrollTo(0, 0);
    for (let i = 0; i < 6; i += 1) { await frame(); }
    const before = { top: Math.round(bar.getBoundingClientRect().top), stuckClass: bar.classList.contains('pgn__sticky-shadow') };
    window.scrollTo(0, jump);   // an instant jump, as End, a link or scroll restoration would do
    const frames = [];
    for (let i = 1; i <= 8; i += 1) {
      await frame();
      frames.push({ frame: i, barTop: Math.round(bar.getBoundingClientRect().top), stuckClass: bar.classList.contains('pgn__sticky-shadow'), band: getComputedStyle(bar, '::before').content !== 'none' });
    }
    runs.push({ jumpTo: jump, before, framesPinnedWithoutTheBand: frames.filter((f) => f.barTop <= 0 && !f.band).length, frames: frames.slice(0, 4) });
  }
  window.__stuckFrames = { runs };
  return window.__stuckFrames;
})()
