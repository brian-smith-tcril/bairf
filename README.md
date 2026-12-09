# sticky-stuck-signal

Working docs for this sidequest. Nothing here is linked from a project repo.

Opened 2026-12-09 on Brian's word, out of the review of openedx/frontend-app-learner-dashboard#878: "not going to raise it on this PR, but i do want to dig into it a little later". Nothing here has been investigated yet; what follows is the starting point as the review left it.

## The question

Paragon's `Sticky` sets its `pgn__sticky-shadow` class whenever the element is not fully inside the viewport, which is not the same as "pinned". #878 hangs a layout change off that class. What does a learner see when the two differ, and what would a stuck signal that means "pinned" take?

A second piece joined on 2026-12-09, on Brian's word ("add it to the sidequest"): the Paragon issue for a stuck signal on `Sticky`, parked in the #878 review since 2026-11-10 with nothing filed. It is described under "The Paragon issue" below.

## What is known (read from source, not observed)

`@openedx/paragon` 23.23.0, `Sticky` (`src/Sticky/index.jsx`; read as `dist/Sticky/index.js` in the #879 review's code worktree):

```js
const observer = new IntersectionObserver(([entry]) => setIsSticky(entry.intersectionRatio < 1), {
  threshold: [1],
  rootMargin: position === 'bottom' ? `0px 0px -${elementWithOffset}px 0px` : `-${elementWithOffset}px 0px 0px 0px`
});
```

`isSticky` becomes the `pgn__sticky-shadow` class and nothing else: no callback prop, render prop or context. With `position="top"` the root margin shaves 1 pixel plus the element's `top` off the top of the viewport, so a pinned element has a ratio under 1. An element the bottom edge of the viewport cuts off, or one wholly below it, also has a ratio under 1. Paragon's own rule for the class is a box shadow, so on an element nobody sees or half sees the difference does not show.

#878 at 8015780826, `src/containers/CoursesPanel/index.scss`: on `.course-list-heading-container.pgn__sticky.pgn__sticky-top.pgn__sticky-shadow` Paragon's shadow is cancelled and a `::before` from `left: -100vmax` to `right: -100vmax` draws a band with a bottom border and the sticky shadow; at the `xl` breakpoint `.main-column .course-list-heading-container.pgn__sticky-shadow` gets `width: calc(100cqi - var(--dashboard-main-column-padding-x) - var(--dashboard-sidebar-column-padding-end))`, which puts Refine at the sidebar's right edge.

## The predicted symptom

In #878 alone the "Courses" heading sits under the "My Learning" title, about 146 from the top of the page at 1440, so it is in view on load and the two meanings of the class agree. #879 (892ffa7160) renders `PathwaysPanelSlot` above `CoursesPanel` in the same column. With enough pathways that the heading starts below the fold, scrolling down should give:

1. the heading entering through the bottom edge already in the stuck layout: the band across the window and, at `xl`, Refine out over the sidebar;
2. a snap to the unstuck layout once the heading is fully in view, Refine jumping back to the main column's edge;
3. the stuck layout again when it pins at the top, as intended.

The wrong state would last for about the bar's own height of scrolling (52 at 8015780826), and again in reverse scrolling up. The PR's earlier hand-rolled sentinel (before 06b8aa22cb) had the same condition, `!entry.isIntersecting` on a sentinel that is also not intersecting below the fold, with only a border and shadow hanging off it then.

Not observed: #878 and #879 have not been rendered together, and #879's panel renders nothing without its dummy-data patch (there is no backend yet).

## The Paragon issue

The idea, Brian's of 2026-11-10 (entry 11 of the #878 review record): `Sticky` keeps `isSticky` as internal state and surfaces it only as the `pgn__sticky-shadow` class, so a consumer that needs styles while stuck can only hang them off the shadow class, which Brian read as a hack. An issue against openedx/paragon would ask for `Sticky` to expose the stuck state on purpose, through a JavaScript callback or a dedicated class independent of the shadow.

Where it stands: nothing drafted, nothing filed. It was parked "to be filed against openedx/paragon once the #878 answers show it is needed"; design confirmed the stuck-only layout on 2026-11-16 (the border and shadow across the whole viewport while stuck, Refine at the right side of the sidebar), so that condition is met. A search of openedx/paragon issues for "Sticky" on 2026-12-09 finds only #4604 (the `z-index`) on the component.

The current example is #878 at 8015780826: both stuck-only rules in `src/containers/CoursesPanel/index.scss` hang off `pgn__sticky-shadow`, the first through a four-class selector that out-ranks Paragon's own rule. Brian's review of 2026-12-07 says in its body that the sticky expanding heading is "at the scale of a new Paragon component".

How the two pieces meet: an issue asking for a public signal has to say what the signal means, and the symptom above is what the current internal state gets wrong ("not fully in view" where a consumer wants "pinned"). So the reproduction comes first and the issue is written from it. A project-repo issue from here goes through the `upstream-issue` skill, gated on Brian at each step.

## Where the earlier notes are

The #878 review record, `review-878.md` on `review/frontend-app-learner-dashboard-878` (`bin/effort path review/frontend-app-learner-dashboard-878`; once that review closes, the tag `review-archive/frontend-app-learner-dashboard-878`):

- entry 9: the switch from the PR's own sentinel and observer to Paragon's `Sticky`, at Brian's ask.
- entry 11: "Paragon's `Sticky` gives consumers no stuck signal", parked on 2026-11-10 with no issue filed. Brian read hanging conditional styles off the shadow class as a hack; the idea was for `Sticky` to expose the stuck state through a JavaScript callback or a dedicated class independent of the shadow.
- entry 12: Claude's read of 06b8aa22cb and c210287748, with this symptom as item 1 of "to check when run", and a solution space for the signal: take the PR's construction and file the Paragon issue; an app-side observer beside `Sticky`; or hold for a `Sticky` that exposes the state. It notes that a signal meaning "pinned" needs a sentinel above the heading compared against the top edge only.
- `screenshot-tooling/` in that worktree: the headless-Chrome render scripts and the `sticky-harness` used for openedx/paragon#4604.

Related and separate: openedx/paragon#4604, `Sticky` has no `z-index` (filed 2026-12-07 from the same review).

## Open, for when this is picked up

- Reproduce it: #878's head with #879's panel and dummy data above it, or a harness with a tall block above a `Sticky`, at a window short enough that the heading starts below the fold.
- Whether the same holds on phones, where only the band applies (the width rule is `xl` only).
- What "pinned" can be detected from: a sentinel above the element against the top edge, `entry.boundingClientRect.top` in the existing observer's callback, or a scroll-driven CSS state.
- The Paragon issue: what it asks for (a callback, a dedicated class, or both), what "stuck" is defined as, and whether the symptom above is its concrete example.
