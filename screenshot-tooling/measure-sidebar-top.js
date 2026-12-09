(() => {
  if (document.readyState !== 'complete' || document.fonts.status !== 'loaded') { return { notReady: 'page' }; }
  if ([...document.querySelectorAll('link[rel=stylesheet]')].some((link) => !link.sheet)) { return { notReady: 'stylesheets' }; }
  const container = document.querySelector('.course-list-heading-container');
  const card = document.querySelector('.course-card');
  const sidebar = document.querySelector('.sidebar-column');
  if (!container || !card || !sidebar) {
    return { notReady: 'no heading container, card or sidebar column', href: location.href, text: document.body.innerText.slice(0, 300) };
  }
  const round = (n) => Math.round(n * 100) / 100;
  const rect = (thing) => {
    if (!thing) { return null; }
    const b = thing.getBoundingClientRect();
    return { top: round(b.top), bottom: round(b.bottom), left: round(b.left), right: round(b.right), height: round(b.height) };
  };
  // The first widget's own box: the first descendant of the sidebar column that paints a border or a background.
  const paints = (el) => {
    const s = getComputedStyle(el);
    return s.borderTopWidth !== '0px' || (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') || s.boxShadow !== 'none';
  };
  const firstChild = sidebar.firstElementChild;
  const painted = [...sidebar.querySelectorAll('*')].find((el) => el.getBoundingClientRect().height > 0 && paints(el));
  const title = document.querySelector('.dashboard-title');
  const row = document.querySelector('.dashboard-row');
  const cardTitle = card.querySelector('h3, h4');
  const k = rect(card); const c = rect(container); const p = rect(painted); const t = rect(title);
  return {
    viewport: { width: innerWidth, height: innerHeight, scrollY: round(scrollY) },
    dashboardTitle: title ? { tag: title.tagName, text: title.textContent.trim(), rect: t } : null,
    dashboardRow: rect(row),
    coursesHeadingContainer: c,
    firstCard: k,
    firstCardTitle: cardTitle ? { tag: cardTitle.tagName, className: cardTitle.className, fontSize: getComputedStyle(cardTitle).fontSize } : null,
    sidebarColumn: { className: sidebar.className, rect: rect(sidebar), paddingTop: getComputedStyle(sidebar).paddingTop },
    sidebarFirstChild: firstChild ? { tag: firstChild.tagName, className: firstChild.className, marginTop: getComputedStyle(firstChild).marginTop, rect: rect(firstChild) } : null,
    sidebarFirstPainted: painted ? { tag: painted.tagName, className: painted.className, text: painted.textContent.trim().slice(0, 60), rect: p } : null,
    offsets: {
      sidebarWidgetTopMinusFirstCardTop: p ? round(p.top - k.top) : null,
      sidebarWidgetTopMinusCoursesHeadingTop: p ? round(p.top - c.top) : null,
      sidebarWidgetTopMinusCoursesHeadingBottom: p ? round(p.top - c.bottom) : null,
      sidebarWidgetTopMinusDashboardTitleBottom: (p && t) ? round(p.top - t.bottom) : null,
    },
  };
})()
