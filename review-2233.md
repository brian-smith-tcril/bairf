# Review: openedx/frontend-app-learning#2233 — feat: Pathway progress page [FC-0137]

https://github.com/openedx/frontend-app-learning/pull/2233

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

Fourth of a five-PR stack by ChrisChV (open-craft fork), all against `master`: #2159 (the pathways strip, landed 2026-12-12) → #2231 (the pathway pages and tabs, landed 2026-12-16 at 21:27 UTC as 9d08ebf571) → #2232 (achievements, open, its review next door) → #2233 → #2268 (outline, open). What the body says it adds: the content of the Progress tab of the pathway pages, a completion card "with a donut showing the completed items of the pathway", a grades table "with the progress, pass grade and current grade of each item, and a link to its details", and a side card "that links to the Achievements tab, or says that none have been earned yet". Two screenshots (not viewed). The body asks to "Review only the changes of this PR" through a compare link, `chris/fal-4398-pathway-achievements-page...chris/fal-4398-pathway-progress-page`, twice, and its "Depends on" line is #2232. It links issue openedx/frontend-app-learning#2166 (not read) and a Figma node (not opened). There is no backend: the testing instructions apply `dev-pathway-dummy-data-1.patch`, then `dev-pathway-no-achievements-dummy-data-1.patch` for the side card's empty state (neither downloaded; whether they apply at this head is not checked). Declared TODO: the backend. The body discloses Claude Opus 5.5 for review and tests.

2026-12-18 06:15 UTC, effort opened on Brian's word ("ok, let's open the review effort for 2233"). Head b62059bb52, not pushed since 2026-12-03 at 20:26 UTC. The branch is behind everything under it. Its merge base with `master` (9d08ebf571) is 9b69394f04, `master..b62059bb52` is 45 commits with #2159's, #2231's and #2232's unsquashed ones among them, and against `master` the PR is 91 files, +3369/-58 (three-dot). GitHub: mergeable conflicting, merge state dirty; `git merge-tree origin/master b62059bb52` conflicts in 24 files. It holds #2232 as of 36011a7418 (the merge 538b948 of 2026-12-03); #2232's head 6e408903bb has 29 commits that are not here, and `git merge-tree 6e408903bb b62059bb52` conflicts in two files, `src/pages/PathwayProgressPage.tsx` and `src/style.scss`. So the diff that can be read as this PR's own is 36011a7418..b62059bb52, which is what the body's compare link shows: 26 files, +872/-12. The commits in the head and in neither `master` nor #2232's head, oldest first: 3c44f00 `feat: add the pathway progress page with its completion, grades and a link to its achievements` (2026-12-01), ed6d93d `feat: Update code with review feedback`, 02be9a2 `refactor: use the pathway tab slug constant in the progress page`, 538b948 (merge of #2232's branch, 2026-12-03), d616d50 `refactor: import i18n from frontend-base in the pathway progress page`, 755bd8f `refactor: render the pathway progress inside the progress page frame`, b62059b `fix: point the pathway grade details to the course progress under Learning` (2026-12-03).

The 26 files: sixteen new under `src/pathways/pathway-progress/` (`PathwayProgress.tsx` +55, `PathwayGrades.tsx` +88, `AchievementsInfo.tsx` +42, `messages.ts` +76, and tests for the first three, +48, +67 and +34; under `pathway-completion/`, `PathwayCompletion.tsx` +31, `PathwayProgressDonut.tsx` +28, `PathwayProgressDonut.scss` +21, `messages.ts` +26 and two tests, +21 and +35; under `progress-ring/`, `PathwayProgressRing.tsx` +43, `PathwayProgressRing.scss` +27 and a test, +35); `src/pages/PathwayProgressPage.tsx` +14/-4 and a new `PathwayProgressPage.test.tsx` +53, with two lines removed from `PathwayPages.test.tsx`; `src/style.scss` +2; and the data layer under `src/pathways/data/`: `api.ts` +15/-1, `apiHooks.ts` +10/-1, `types.ts` +15, `api.test.ts` +10/-1, `apiHooks.test.tsx` +29/-1 and `__fixtures__/pathways.ts` +47/-2.

GitHub: review decision review required; reviews requested of kdmccormick and Brian (by ChrisChV, 2026-11-24); rpenido approved on 2026-11-24 after his review of 2026-11-16, whose nine threads ChrisChV answered with 2f4bc22 on 2026-11-17, all resolved; all six checks pass on b62059bb52; labels "open-source-contribution", "product review" and "waiting for eng review". Eleven threads, two unresolved, both rpenido's of 2026-12-10 asking Brian whether a component belongs in Paragon, both answered by Brian the same day (entry 1). None of the threads is Brian's.

2026-12-18, a scoped read on Brian's word, for one question: are `PathwayProgressRing` and `PathwayProgressDonut` coupled to data or logic of this PR or this app (entry 2). Decided by Brian along the way: neither moves to Paragon before this PR lands (entry 1); the simple ring as used here is one component for both sizes, provided centering text in it needs no pile of style hacks; and before the PR lands a Paragon issue proposes it as a component, names the course progress donut as the complex version, and leaves open whether Paragon wants one component with two modes or two components (entry 2). Nothing drafted, nothing on GitHub.

Read so far: the PR body, the last 25 timeline items, the two unresolved threads whole and the first lines of each comment in the nine resolved ones, the own commit list and the file stat of 36011a7418..b62059bb52; for entry 2, the ring's and the donut's source, stylesheets and tests, their two callers and `pathway-completion/messages.ts`, and the course progress donut on `master` whole. The rest of the diff is not read, nothing is run or rendered, and `npm ci` has not been run in the code worktree yet. Open and Brian's: who writes the Paragon issue, whether the ring takes a generic name and place, and where the ask goes (entry 2); and whether a pass over the rest happens at this head on 36011a7418..b62059bb52, or waits for ChrisChV to bring the branch onto #2232's head or `master`.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-18 | 9b69394f04 | b62059bb52 | effort opened: the PR body, the last 25 timeline items, the eleven threads (the two unresolved whole), the own commit list and the file stat of 36011a7418..b62059bb52, `git merge-tree` against `master` and against #2232's head 6e408903bb, checks and review state from GitHub. The diff not read, not run, suite not run | none |
| 2026-12-18 | 9b69394f04 | b62059bb52 | no sync (row added by hand; head unchanged). Scoped, on Brian's word: `progress-ring/PathwayProgressRing.{tsx,scss,test.tsx}`, `pathway-completion/PathwayProgressDonut.{tsx,scss,test.tsx}`, `pathway-completion/{PathwayCompletion.tsx,messages.ts}`, `PathwayGrades.tsx` and the `src/style.scss` hunk, whole; beside them `src/course-home/progress-tab/course-completion/{CompletionDonutChart.jsx,CompletionDonutChart.scss,CompleteDonutSegment.jsx}` at `master` 9d08ebf571, and the same two components at #2268's head b06c4bd218. Nothing else of the diff read, not run, not rendered | none; entry 2 open |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Do `PathwayProgressRing` and `PathwayProgressDonut` belong in Paragon?

Status: posted https://github.com/openedx/frontend-app-learning/pull/2233#discussion_r4876966680 and https://github.com/openedx/frontend-app-learning/pull/2233#discussion_r4876095402 (Brian, 2026-12-10, his own words, before this effort, nothing drafted here; replies on rpenido's two threads, both still unresolved)

Rests on: the two threads as of 2026-12-18 06:15 UTC; neither component's source read here (b62059bb52)

rpenido's question, on `progress-ring/PathwayProgressRing.tsx` line 15 and `pathway-completion/PathwayProgressDonut.tsx` line 11, both 2026-12-10: "@brian-smith-tcril Do you think this belongs to Paragon?"

Brian on the ring, 18:12 UTC: "I think that'd be a good idea! We have https://paragon-openedx.netlify.app/components/progressbar/ which is currently just a react-bootstrap component passthrough, but supporting other ways to display progress (such as a ring) would be great!"

Brian on the donut, 17:00 UTC: "I think so! We already have [`CompletionDonutChart` in `frontend-app-learning`](https://github.com/openedx/frontend-app-learning/blob/master/src/course-home/progress-tab/course-completion/CompletionDonutChart.jsx), so building out a shared component that can be used by both would be great from a consistency perspective!"

No reply from ChrisChV or rpenido on either thread since.

Decided (Brian, 2026-12-18): the move to Paragon will not happen before this PR lands. What this PR is held to is what the info strip was held to on #2159 and openedx/frontend-app-learner-dashboard#880: "we should make sure the architecture of those components is not coupled to data/logic specific to this PR or even this frontend-app" (entry 2).

A search of openedx/paragon's open issues and PRs for "progress ring", "donut", "circular progress", "ProgressBar ring" and "radial" (2026-12-18) returns nothing: there is no Paragon issue for either component.

### 2. Are `PathwayProgressRing` and `PathwayProgressDonut` coupled to data or logic of this PR or of this app?

Status: open: Brian's, what is raised and how; nothing drafted

Rests on: `src/pathways/pathway-progress/progress-ring/PathwayProgressRing.{tsx,scss,test.tsx}`, `src/pathways/pathway-progress/pathway-completion/{PathwayProgressDonut.tsx,PathwayProgressDonut.scss,PathwayProgressDonut.test.tsx,PathwayCompletion.tsx,messages.ts}`, `src/pathways/pathway-progress/PathwayGrades.tsx` and the `src/style.scss` hunk at b62059bb52; `src/course-home/progress-tab/course-completion/{CompletionDonutChart.jsx,CompletionDonutChart.scss,CompleteDonutSegment.jsx}` at `master` 9d08ebf571; `src/pathways/progress-donut/` and `src/pathways/progress-ring/` at #2268's head b06c4bd218; entry 2 of openedx/frontend-app-learner-dashboard#880's record for the info strip precedent. Nothing run or rendered. Both components are new in this PR.

How the two are built today. They are already two layers.

`PathwayProgressRing` (43 lines) imports `classnames` and two React types, nothing else: no pathway type, no hook, no i18n, no `@openedx/frontend-base`. Props: `percentage: number`, `children?: ReactNode`, and every other `SVGProps<SVGSVGElement>` spread onto the `svg`. It clamps the percentage to 0..100 and draws a track circle and one segment circle in a `0 0 42 42` viewBox. Its two callers: `ProgressCell` in `PathwayGrades.tsx` (`className="learning-pathway-progress-ring-sm mr-2"`, `aria-hidden`, beside the formatted percent) and `PathwayProgressDonut`.

`PathwayProgressDonut` (28 lines) takes `completed: number` and `total: number`, computes the percentage, and renders the ring with `role="img"`, an `aria-label` and two `text` children. It imports `useIntl` from `@openedx/frontend-base` and `./messages`. One caller here, `PathwayCompletion.tsx`.

What is pathway-specific in the ring: its name, its class `learning-pathway-progress-ring` (and the modifier `learning-pathway-progress-ring-sm`), and where it lives, `src/pathways/pathway-progress/progress-ring/`. Nothing in its logic or props.

What is pathway-specific in the donut:

- Its two messages, `learning.pathways.progress.donut.completed` ("completed") and `learning.pathways.progress.donut.completedItems` ("{completed} of {total} items completed"). "items" is the pathway's word for what is counted, and both descriptions say "pathway progress donut chart". They sit in `pathway-completion/messages.ts` with the two messages of the `PathwayCompletion` card.
- What it draws in the center, `{completed}/{total}` over the "completed" label, is fixed inside it; a caller cannot give it other text.
- Its name, its class `learning-pathway-progress-donut`, and its directory, `pathway-completion/`, the card's.

Nothing in either reads `PathwayData`, `GradeData`, a query hook or the route. The numbers come in as props.

What a caller of the ring has to know that is the ring's own business (the contract, not coupling to pathways): `children` are placed "in the 42x42 coordinates of its viewBox", so the donut's `text` elements carry `x="21" y="22"` and its stylesheet `font-size: 8px` and `3.2px` in viewBox units; the small size is a class name passed through `className`, defined in the ring's stylesheet; the colors (`--pgn-color-light-400` track, `--pgn-color-primary-500` segment) and the stroke width are fixed in the stylesheet; and the ring has no accessible name of its own, each caller passes `aria-hidden` or `role` and `aria-label`.

Against `CompletionDonutChart` on `master`, the component Brian's reply names: it calls `useProgressData()` itself, draws three segments (complete, incomplete, locked) with a popover on each and dividers between them, puts a percent in the center in the monospace family, and gives its text to assistive technology in an `sr-only` `div` after an `aria-hidden` `svg`. The two share the viewBox, the radius (15.91549430918954, a circumference of 100), the 6px stroke and `max-width: 178px`. The ring here has one segment, so a component serving both needs more than this one's props; that is for the Paragon proposal, not this PR.

#2268 (head b06c4bd218) already moves both: `src/pathways/progress-ring/` and `src/pathways/progress-donut/`, the four source and style files byte for byte these, the donut's two messages in their own `progress-donut/messages.ts`, and a second caller of the donut, `src/pathways/pathway-outline/PathwayOverview.tsx`. So the author's stack already treats both as shared across the pathway pages, one PR up.

Against the info strip precedent. What Brian asked for on #2159 and #880 was three things: a generic component (generic name, generic class prefix, a generic place: `src/generic/info-strip/` in this repo), a thin pathways caller holding the pathway reads and messages, and a note in the code pointing at the Paragon issue (openedx/paragon#4607). Here the layering exists and the generic layer's logic is clean; what is missing against the precedent is the generic name, class and place for the ring, the donut's pathway text living in the donut rather than in its caller, and the note, for which there is no Paragon issue to point at (entry 1).

Solution space, independent choices:

1. The ring's name and place. (a) As it is. (b) Generic, as `src/generic/info-strip/` was: `ProgressRing` under `src/generic/progress-ring/`, classes `progress-ring*`. Size: three files moved, the two imports, the two class strings in the callers, the `src/style.scss` line; #2268 moves the same files again and would follow.
2. The donut. (a) As it is: it is the pathways caller of the ring, with the pathway's text, and only its name and place say so loosely. (b) A generic donut that takes its center text and its accessible name from the caller (props or children), with the two messages moving to `PathwayCompletion` (and, in #2268, `PathwayOverview`, which then repeats them, or a small pathways wrapper keeps them in one place). (c) No donut component: the pathways caller renders the ring with its own children, as the donut does today, under a pathways name.
3. The ring's contract: the size as a class against a prop; children in viewBox coordinates. Raise here, or leave to the Paragon proposal.
4. The note and the issue. A doc comment on the ring pointing at a Paragon issue, as `InfoStrip`'s does; the issue does not exist. Who writes it, and whether the comment waits for it.

Claude's read: the ring passes the bar Brian set, in everything but its name, class and directory; 1(b) is the continuation of the info strip pattern and is small. The donut is where the pathway text is, and 2(a) and 2(c) are the same thing under two names: what it is today is already the "thin pathways caller", 28 lines. 2(b) is a second generic component, more than the precedent asked for. 3 is the Paragon proposal's. Nothing decided. (Superseded by Brian's point below: this read took the donut-on-ring layering as given.)

2026-12-18, Brian, on that read: "i can see how you're coming to that conclusion with the ring as it stands, but i was thinking of the donut used by the course progress page and how that has multiple sections so it would feel strange to have the tiny ring that sits next to a number to show progress be the same as the big donut that can be split into pieces and do hover and more complex stuff". So the two are two components, not one in two sizes, which is also how his two replies of 2026-12-10 read (entry 1): the ring beside Paragon's `ProgressBar`, the donut beside `CompletionDonutChart`. What is coupled, in that light, is the donut to the ring.

What that coupling is in the code. `PathwayProgressDonut` renders `PathwayProgressRing` and puts its two `text` elements in as `children`. The ring's `children` prop and its comment ("Drawn in the center of the ring, in the 42x42 coordinates of its viewBox") exist for that one caller; the other caller, `ProgressCell`, passes none. The ring's stylesheet carries both sizes: 6px strokes by default, which is the donut's, and `learning-pathway-progress-ring-sm` (1.5rem, 9px strokes), which is the table's.

The course progress donut, read whole at `master` 9d08ebf571 (`CompletionDonutChart.jsx`, `CompleteDonutSegment.jsx`, `IncompleteDonutSegment.jsx`, `LockedDonutSegment.jsx`, `CompletionDonutChart.scss`, `CourseCompletion.jsx`; `CompletionDonutChart` has one caller, `CourseCompletion`):

- Three segments, each its own component: a `g.donut-segment-group` with `tabIndex="-1"`, focus and blur handlers that show a Paragon `Popover` through `OverlayTrigger`, a `circle` with the segment's `strokeDasharray`, and a `rect` (or, for locked, a lock icon `path`) rotated into the stroke as the popover's anchor.
- The segments are not independent: `CompleteDonutSegment` takes `lockedPercentage` to compute its own `strokeDashoffset` and to draw the dividers between segments. The layout of the whole ring is spread across the three.
- The center is a percent and a label; the text for assistive technology is an `sr-only` `div` with one sentence per segment, after an `aria-hidden` `svg`.
- It reads `useProgressData()` itself.

The pathway donut against it: two values (completed, the rest), no popovers, no focus, a count in the center where the course has a percent. `PathwayCompletion.tsx` is `CourseCompletion.jsx`'s markup (`section` with `mb-4 rounded raised-card p-4`, the same `row` and the same two columns), so the pathway progress page's card is built as the twin of the course progress page's, as the dashboard strip was of the course strip.

Solution space, restated on Brian's point; independent choices:

1. Whether the donut is built on the ring. (a) As it is. (b) Separate: the donut draws its own track and segment, and the ring loses `children` and the 6px default, leaving a small single-value indicator. Size: about ten lines into `PathwayProgressDonut.tsx`, the two stroke rules into its stylesheet, one prop and a comment out of the ring; the tests of both follow. Choice 3 of the first list (children in viewBox coordinates) goes away with it.
2. If separate, how far the donut goes toward the course's in this PR. (a) A pathway donut only: its own SVG, one segment, the pathway's text; the app has two donuts until there is a shared one. (b) A generic donut (segments, center content and accessible text from the caller) with the pathway page as its only caller and `CompletionDonutChart` untouched; its contract is then checked against the course's chart on paper only. (c) The same, with `CompletionDonutChart` moved onto it here: existing course progress code, its popovers, focus handling and tests, none of it in this PR's diff today.
3. The ring's name and place: as choice 1 of the first list.
4. The note and the issue: now two Paragon proposals, a ring beside `ProgressBar` and a donut chart, neither written.

Claude's read: 1(b) is what Brian's point asks for and is small. On 2, (c) is outside what this PR changes; between (a) and (b) the question is whether a segment contract designed without moving `CompletionDonutChart` onto it is worth having, given that the hard part of that chart (offsets that depend on the other segments, the popover anchors) is exactly what the pathway donut does not exercise. Not decided.

Decided (Brian, 2026-12-18), which settles choices 1 and 2 above as 1(a) with a condition, and makes choice 4 one issue:

- One simple component, as it is used here, working both small (beside the number in the grades table) and big (the completion card): "we can have the simple version that's used here and have it work both small and big (as long as we don't need a bunch of style hacks to get text centered in it)".
- "before it lands a paragon issue should be made proposing it as a component, and also mentioning the course progress donut as a more advanced/complex version of it, leaving an open question on the paragon issue as to if we want to make one component that has both simple and complex \"modes\" that would work for both this simple design and the course design, or if we want to have separate components".

The condition, against the code at b62059bb52 (read, not rendered). The ring has nothing for centering: it draws `children` inside the `svg`. The donut centers its two `text` elements with `text-anchor: middle` at `x="21"` (the viewBox's center) and fixed baselines `y="22"` and `y="27"`, with `font-size: 8px` and `3.2px`, which are viewBox units and so scale with the ring. No transform, no `dominant-baseline`. For comparison, `CompletionDonutChart` on `master` puts both `text` elements at `x="50%" y="50%"` and moves them with `transform: translateY(-0.6em)` on the number and `translateY(0.25em)` on the group, each written four times with vendor prefixes. So today's centering is four numbers in the caller (two baselines, two font sizes) and none in the ring; whether that counts as a hack, and whether the two lines sit centered at both sizes, is not judged here and not looked at in a browser.

The precedent for the issue. openedx/paragon#4607 ("Proposal: new InfoStrip component") was written by ChrisChV on 2026-12-08, after Brian's thread on #2159 (https://github.com/openedx/frontend-app-learning/pull/2159#discussion_r4755347329 and the comments before it) asked for two things, "Create an issue on the Paragon repo proposing a new component" and "Update the implementation in this PR to not be pathways-specific", with "getting the component added to Paragon won't block this PR". Its sections: "Feedback summary" (where the pattern came from, the use cases with screenshots and PR links), "Improvements" (the component in one paragraph) and "Current behavior (MFE implementation)". It was later updated with the dashboard strip as a second use case at Brian's request on openedx/frontend-app-learner-dashboard#880.

Still open, Brian's: who writes the Paragon issue (on #2159 the author did, asked in a review thread); whether the ring also takes a generic name, class and place as the info strip did (choice 3; its logic and props are already free of pathways); and where the ask goes (rpenido's two threads are where the Paragon question already sits). Nothing drafted.
