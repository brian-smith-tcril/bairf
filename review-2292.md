# Review: openedx/frontend-app-learning#2292 — feat!: let sidebar widgets check their own availability

https://github.com/openedx/frontend-app-learning/pull/2292

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

No pass over the diff yet. On 2026-12-10 Brian posted an opening comment at head fcb6d0136e (ledger 1): in favour of the change at a high level, and asking for the PR to be split into two commits. arbrandes force-pushed the split at 21:28 UTC and answered "@brian-smith-tcril, done!" (https://github.com/openedx/frontend-app-learning/pull/2292#issuecomment-7601047090): 0ff952cff7, `feat!: remove the discussions sidebar widget` (41 files, +61/-1100), then 41a852fb51, `feat!: let sidebar widgets check their own availability` (13 files, +470/-58), on the same base 817d7a41f1. The new head's tree is the old head's tree (9cda951611 for both fcb6d0136e and 41a852fb51), so the split changed no content. Read from GitHub at 22:03 UTC: all six checks pass, review decision review required, merge state blocked, reviews requested of Brian and diana-villalvazo-wgu, no review or thread from anyone. He picks the review back up on 2026-12-11.

2026-12-11: the code worktree is synced to 41a852fb51 (it was clean at fcb6d0136e; `npm ci` has not been run there yet). Brian started with the second commit, 41a852fb51, and his first question is `unitId` in `useInitialSidebar.ts` (ledger 2). Read so far: that commit's source changes under `src/courseware/course/sidebar/` for where `unitId` goes; its tests and READMEs only for the lines that mention `unitId`; 0ff952cff7 not at all. Nothing run.

2026-12-11 15:32 UTC: Brian posted his first inline comment, his own words, as a comment review with no body (https://github.com/openedx/frontend-app-learning/pull/2292#pullrequestreview-6301478489): on `useSidebarSync.ts` line 13, the `| null`s, asking for `Course.jsx` to stop defaulting `unitId` to `null` and for `unitId?: string` in the PR's types, with a follow-up issue for a sweep of `null` `defaultProps` ported literally (ledger 2, https://github.com/openedx/frontend-app-learning/pull/2292#discussion_r4889890303). Before it, at 10:56 UTC, arbrandes force-pushed a rebase onto `master` at 494c7a7819: d7479b41bf and 5c29cd7442, both `=` in `git range-diff 817d7a41f1..41a852fb51 494c7a7819..5c29cd7442`, with no comment beside it. GitHub after the comment: head 5c29cd7442, review decision review required, merge state blocked, review requested of diana-villalvazo-wgu and no longer of Brian, one thread, unresolved. The code worktree is still at 41a852fb51, clean; the new head is fetched, not synced. Waiting on arbrandes for the thread. Not read yet: the rest of the second commit beyond the `unitId` lines, its tests and READMEs, and the first commit.

2026-12-11 16:22 UTC, from GitHub and a fetch of the PR head (no sync, nothing run; the code worktree is still at 41a852fb51, clean; Brian has not read the commit): arbrandes answered the thread at 16:19 UTC (https://github.com/openedx/frontend-app-learning/pull/2292#discussion_r4890512337) with 750397b27f, `refactor: make the sidebar's unitId optional instead of nullable`, a third commit on top of 5c29cd7442 with no rebase (ten files, +28/-28), and opened openedx/frontend-app-learning#2296 for the sweep. Claude's read of it is entry 3: the types, the `Course.jsx` default, the README and the type comment are as the comment asked; one line is more than a rename, `useUnitShiftBehavior.ts` line 48, which now also runs the unit-shift branch on the first effect of a URL with no unit. GitHub: head 750397b27f, all six checks pass, mergeable, merge state blocked, review decision review required, review requested of diana-villalvazo-wgu, one thread, unresolved, arbrandes's reply the last word. Waiting on Brian: his read of 750397b27f and what he makes of line 48 (entry 3). Later the same day, on Brian's word, the code worktree was synced to 750397b27f, `npm ci` run, and the line 48 read checked by running (entry 3, "Run"): no test under `src/courseware` or `src/slots` needs the added condition, and a probe shows the two differences the read named. Brian is drafting a reply on the thread to reach a shared understanding of the knock-on change, not to ask for a change. On his question whether the reply's "not checked" line could be checked: it was, with a routed probe (entry 3, "Routed run"). `Course` is mounted with no unit and keeps its `SidebarProvider` when the redirect adds one on a course root URL, and on a sequence URL when the sequence metadata answers after the course metadata; the draft in `reply-unitid-thread.md` says so in place of the "not checked" line. 17:03 UTC: Brian posted the reply on the thread (https://github.com/openedx/frontend-app-learning/pull/2292#discussion_r4891060001, comment review 6302917390 with no body). It is the draft as it stood, with one change of his: the Claude-generated part is folded in a `<details>` block with the summary "Claude response", and the note block ("The rest of this comment was generated by Claude") sits above the fold. `reply-unitid-thread.md` now holds the text as posted. The reply asks for no change; in Brian's words it is to "reach a shared understanding on the thread". GitHub at 17:04 UTC: head 750397b27f, review decision review required, merge state blocked, review requested of diana-villalvazo-wgu, the one thread unresolved with Brian's reply the last word. Waiting on arbrandes. Still not read: the rest of 5c29cd7442 beyond the `unitId` lines, its tests and READMEs, and d7479b41bf. Still not read: the rest of 5c29cd7442 beyond the `unitId` lines, its tests and READMEs, and d7479b41bf.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-10 | 817d7a41f1 | fcb6d0136e | effort opened; no files read | PR comment by Brian asking for the two-commit split (ledger 1) |
| 2026-12-11 | 817d7a41f1 | 41a852fb51 | `bin/review sync` across the split (tree unchanged). In progress, Brian leading, second commit first: 41a852fb51's changes to `SidebarContext.tsx`, `auxiliarySidebarWidgets.ts`, `Sidebar.jsx`, `useSidebar.ts` and the three hooks, and `useInitialSidebar.ts`, `useUnitShiftBehavior.ts`, `useSidebarSync.ts` and `SidebarContext.tsx` whole at the head, for `unitId` (ledger 2); `Course.jsx`, `CoursewareContainer.tsx`, `CoursewarePage.tsx`, `routes.tsx` and `CoursewareRedirects.tsx` lines 1 to 90 for where the value comes from. Not run, suite not run | comment review by Brian, https://github.com/openedx/frontend-app-learning/pull/2292#pullrequestreview-6301478489 (15:32 UTC): one inline comment (ledger 2); the pass goes on |
| 2026-12-11 | 494c7a7819 | 5c29cd7442 | no sync (row added by hand; the code worktree stays at 41a852fb51), from a fetch of the PR head: `git range-diff` across the 10:56 UTC rebase, both commits `=`. Nothing new read | none |
| 2026-12-11 | 494c7a7819 | 750397b27f | no sync (row added by hand; the code worktree stays at 41a852fb51), from a fetch of the PR head: `git range-diff` (d7479b41bf and 5c29cd7442 `=`, 750397b27f new); `git show 750397b27f` whole (ten files) against entry 2's list for the author's answer; `useUnitShiftBehavior.ts` whole, `useSidebarSync.ts` lines 19 to 80, `SidebarContext.tsx` lines 60 to 150 and `Course.jsx` lines 14 to 85 at the head; `git grep` at the head for `isInitialLoadRef`, `unitId = null`, the `unitId` prop types of the four slots `Course.jsx` renders, and test renders of `SidebarProvider`; `routes.tsx` lines 93 to 130 and `CoursewarePage.tsx` lines 37 to 46; arbrandes's reply, openedx/frontend-app-learning#2296, CI checks. Not run, suite not run | none yet: entry 3 open, Claude's read; Brian has not read the commit |
| 2026-12-11 | 494c7a7819 | 750397b27f | `bin/review sync` from 41a852fb51 (clean), `npm ci` on Node 24.22.3. On Brian's word, to check entry 3's read by running: `npm run test -- src/courseware src/slots` as committed (96 suites, 837 tests pass) and with `isInitialLoadRef.current \|\|` removed from `useUnitShiftBehavior.ts` line 48 (the same 96 and 837 pass); a throwaway probe test of `useUnitShiftBehavior` and `useSidebarSync` (`patches/unit-shift-probe.test.js`) run three ways: against 5c29cd7442's two hooks with `null`, against the head's with the condition removed, and against the head as committed. Then a routed probe (`patches/route-probe.test.jsx`, the setup of `CoursewareContainer.test.jsx` with `useUnitShiftBehavior` wrapped to record its calls): four page loads through the real route array, at jsdom's default width and at 1400 pixels, as committed and at 1400 with the condition removed (outputs in `patches/route-probe-output-*.txt`); `CoursewareRedirects.tsx` and `CoursewareContainer.tsx` whole, `TabPage.tsx` lines 60 to 145 and `useIsCourseLoaded` read for what each side waits on. The code worktree is back at the head and clean. Nothing rendered in a browser; the full suite, lint and types not run | thread reply by Brian, https://github.com/openedx/frontend-app-learning/pull/2292#discussion_r4891060001 (17:03 UTC): his words and a Claude-generated part (entry 3) |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Can the discussions sidebar removal be a separate commit from the availability check?

Status: posted https://github.com/openedx/frontend-app-learning/pull/2292#issuecomment-7600801446
Rests on: the PR's single commit at head fcb6d0136e; no files read.

Brian's comment, posted 2026-12-10 as a conversation comment (not a review thread), verbatim:

> High-level I'm a huge fan of  this!
>
> One small thing that would be nice for reviewing/future bisecting: could you split this into 2 commits so the discussions sidebar removal part is separate from the availability check stuff?

Answered 2026-12-10 21:28 UTC by arbrandes, "@brian-smith-tcril, done!" (https://github.com/openedx/frontend-app-learning/pull/2292#issuecomment-7601047090), with a force-push to 41a852fb51: 0ff952cff7 is the discussions sidebar removal and 41a852fb51 the availability check, and the head's tree is unchanged from fcb6d0136e's (9cda951611). Neither commit read.

### 2. What is `unitId` doing in `useInitialSidebar`, and why `unitId: string | null` and not `unitId?: string`?

Status: posted https://github.com/openedx/frontend-app-learning/pull/2292#discussion_r4889890303 (Brian, 2026-12-11 15:32 UTC, his own words, on `useSidebarSync.ts` line 13 at 5c29cd7442)
Rests on: src/courseware/course/sidebar/hooks/useInitialSidebar.ts, useUnitShiftBehavior.ts, useSidebarSync.ts, src/courseware/course/sidebar/SidebarContext.tsx, auxiliarySidebarWidgets.ts, useSidebar.ts, src/courseware/course/Course.jsx, src/courseware/CoursewareContainer.tsx, src/pages/CoursewarePage.tsx, src/routes.tsx at 41a852fb51; `git grep 'unitId: string | null' 817d7a4 -- src/slots`

Two separate things happen to `unitId` in 41a852fb51.

The type. Six declarations go from `unitId: string` to `unitId: string | null`: `Props` in `SidebarContext.tsx`, `SidebarAvailabilityContext`, `SidebarContextValue`, and the `Params` of `useSidebarSync` and `useUnitShiftBehavior`, plus the new one in `useInitialSidebar`. No value changes: `null` already reached `SidebarProvider` on the base. `routes.tsx` has a `:sequenceId` route with no unit segment (lines 101 and 121), `CoursewarePage.tsx` line 39 reads `unitId?: string` from `useParams()`, `CoursewareContainer.tsx` hands it on as `routeUnitId`, and `Course.jsx` line 21 defaults it, `unitId = null`, before line 59's `<SidebarProvider courseId={courseId} unitId={unitId}>`. `Course.jsx` is not in this PR. So the base's `unitId: string` was wrong about a unit-less sequence URL, and the commit's BREAKING CHANGE line about a `null` `unitId` is that correction on the exported context type. `CoursewareRedirects.tsx` sends a sequence URL on to its unit URL, so `null` lasts until that redirect, and for good on a sequence with no units (lines 80 to 90).

The new parameter. `useInitialSidebar` takes `unitId` and its `useMemo` body never reads it: it is only in the dependency list (line 67), so the memo runs again on each unit. The body reads storage (`getSidebarId`, `isSidebarClosedByUser`), which is not a dependency React sees, and the comment at lines 59 to 61 says so; `useInitialSidebar.test.js` gains "reads storage again on a new unit, though nothing else changed".

`?` against `| null`:

- `unitId?: string` is `string | undefined`, and the value that arrives is `null` (`Course.jsx` line 21). With `?` the type is wrong about that value again, or the `Course.jsx` default changes, and that default also feeds nine slots that declare `unitId: string | null` on the base (`AuxiliarySidebarSlot`, `AuxiliarySidebarTriggerSlot`, `CourseOutlineMobileSidebarTriggerSlot`, `CourseOutlineSidebarSlot`, `CourseOutlineSidebarTriggerSlot`, `LearnerToolsSlot`, `SequenceBottomNavigationSlot`, `SequenceContainerSlot`, `SequenceNavigationSlot`).
- `?` lets a caller leave it out. In `useInitialSidebar` the parameter exists only as a memo dependency, so a call without it type-checks and loses the per-unit recompute. `string | null` makes the one caller, `SidebarStateProvider`, pass it.
- `useUnitShiftBehavior` assigns `unitId` to `previousUnitIdRef` and `courseOutlineSetByUnitRef` (lines 49, 73, 91, 114), both `MutableRefObject<string | null>` on the base.
- The repo spells it both ways with a seam at `Course.jsx` line 21: `unitId?: string` above it (`CoursewarePage.tsx`, `CoursewareContainer.tsx`, `src/generic/course-params/index.tsx`, `CoursewareTabSlot`), `string | null` below it.

Pre-existing and not in the diff: `previousUnitIdRef` starts `null` "so first render triggers unit shift logic" (`SidebarContext.tsx` line 78), and with a `null` `unitId` the test at `useUnitShiftBehavior.ts` line 48 is `null !== null`, so that logic waits for the unit.

Why there is no unit, and why that is `null` (Brian's follow-up, 2026-12-11; also read: `src/courseware/CoursewareRedirects.tsx` whole, `docs/decisions/0008-liberal-courseware-path-handling.md`, `Course.jsx` at ea02141^):

- No unit: the URL has nothing in the unit segment, and which unit it means is only known once a query answers. Of ADR 0008's six path forms, four have an empty unit segment: the course root, a section, a sequence, and a unit ID sitting in the sequence segment (there `useParams()` has the unit as `sequenceId`). `CoursewareRedirects` sends each on to `/course/:courseId/:sequenceId/:unitId`, and each rule waits for data: `getSequenceUnitRedirect` for the sequence metadata (`unitIds[sequence.activeUnitIndex ?? 0]`), `getCourseRootRedirect` for the resume block, `getSectionRedirect` and `getParentSequenceRedirect` for the course and the parent-sequence lookup. `CoursewareContent` renders `<CoursewareRedirects />` beside `<TabPage>` with `<Course unitId={routeUnitId}>` in it, so `Course` can be up with no unit while a rule waits (when `TabPage` renders its children was not traced). A sequence with no units never gets one: `getSequenceUnitRedirect` needs `hasUnits`, and `getEmptySequenceRedirect` strips a unit segment off.
- `null` and not `undefined`: `useParams()` gives `undefined`; `Course.jsx` line 21 turns it into `null`. Before the frontend-base conversion (ea02141, 2026-11-25) that was `Course.defaultProps = { unitId: null }` beside `unitId: PropTypes.string`, and the conversion kept the value as a default parameter. `Sequence.jsx` line 50 has the same default. So `null` is the legacy `defaultProps` value carried over, not a choice of this PR.

Is the `null` doing anything, or is it only inherited (Brian, 2026-12-11: "the why i care about is why null rather than undefined")? Also read: `@openedx/frontend-base` 2.0.0-alpha.23's `dist/tools/eslint/base.eslint.config.js` and `dist/tools/typescript/tsconfig.json` (from the #2159 code worktree's `node_modules`), `openedx/eslint-config` `.eslintrc.js` and `airbnb/javascript` `packages/eslint-config-airbnb/rules/react.js` on their default branches, and the archived effort `project-archive/learning-frontend-base`.

- No reason is recorded. The value is the legacy `Course.defaultProps` one. The archived conversion effort names openedx/frontend-app-learning#2267 in its tag, and none of its files mentions `Course.jsx`'s `unitId` default. Its decision 11 on #2189 is the nearest prior decision, and it goes the other way: "`defaultProps` become default parameters, and `null` defaults go", for props where "no reader tells the two apart".
- Nothing requires it today. frontend-base's lint config has no `react/require-default-props`. airbnb's config sets that rule to `error`, the legacy chain (`@openedx/frontend-build` → `@edx/eslint-config` → `airbnb`) now turns it `off`; whether it was on when `unitId: null` was first written is not checked.
- Two readers in the sidebar do tell `null` from `undefined`, both pre-existing and outside the diff's changed lines. `previousUnitIdRef` starts at `null` (`SidebarContext.tsx` line 78) and `useUnitShiftBehavior.ts` line 48 tests `previousUnitIdRef.current !== unitId`: with `undefined` that is true on the first render of a unit-less URL, so the unit-shift branch runs with no unit and clears `isInitialLoadRef` before the unit arrives. `courseOutlineSetByUnitRef` also starts at `null`, and `useSidebarSync.ts` line 51 tests `=== unitId`. No non-test file in `src` compares a unit ID with `null` or `undefined` by name.
- What an `undefined` version touches: the three defaults (`Course.jsx` line 21, `Sequence.jsx` line 50, `SequenceContent.jsx` line 16), the nine slot prop types and their READMEs, the six sidebar types, and the two refs' starting values or a `?? null` where they are compared. Of those, this PR writes only the six sidebar types.
- What is this PR's: it spells `null` into `SidebarAvailabilityContext`, the type a widget author's `isAvailable` is written against, with a README line telling authors to cope with `null`.
- Where that decision 11 landed: openedx/frontend-app-learning#2234 (Brian's, `refactor: port the dates tab to frontend-base`, merged into the `frontend-base` branch 2026-11-10 as 07e7175b8e, closing #2189), commit 471eba6df8, in `frontend-base/src/generic/user-messages/`. Against the legacy files at ea02141^: `Alert.jsx` drops `onDismiss: null` and `children: undefined` and keeps `dismissible = false` and `stacked = false`; `AlertList.jsx` drops `topic: null` and `className: null` and keeps `customAlerts = {}` and `customProps = {}`; `UserMessagesProvider.jsx` drops `children: null`. The later uses the effort's decision docs name (`AssignmentTypeCell`'s `footnoteMarker`, #2190; four components, #2247; `EffortEstimate`, #2251) were read in the docs only, not in code.
- Checked on Brian's question whether the `null` is sure to come from the `defaultProps` default (2026-12-11), by enumeration at 41a852fb51, nothing run: `SidebarProvider` is rendered in one non-test place, `Course.jsx` line 59; the `Course` component is imported in one non-test place, `CoursewareContainer.tsx` line 18, which passes `unitId={routeUnitId}`, a `string | undefined` from `useParams()`, through `CourseWrapper`'s prop spread (`Course.jsx` line 129). So the default at `Course.jsx` line 21 is the only non-test source of a `null` there. `git log -S'unitId: null' -- src/courseware/course/Course.jsx` has the `defaultProps` entry present from 2020 (501500f, 46cd511, 9cbb765) until ea02141 replaced `Course.defaultProps = { courseId: null, sequenceId: null, unitId: null }` with the default parameters. Not established: which PR on the `frontend-base` branch made that replacement (the branch is gone from GitHub), and why this PR's author widened the types now: the PR body does not mention `unitId` or `null`, and the code comments name the situation ("No unit on a sequence URL that names none"), not where the value comes from.

Brian's comment, verbatim (a `suggestion` block on the one line, `unitId: string | null;` in `useSidebarSync.ts`):

> The `| null`s in here are sticking out to me.
>
> It looks like that's because of
> https://github.com/openedx/frontend-app-learning/blob/494c7a781923e4a21600bf2d56b87e877e4c1039/src/courseware/course/Course.jsx#L21
>
> which is a literal port of
>
> https://github.com/openedx/frontend-app-learning/blob/6a98e18b8a0eb9c85077fdc8d5e89a2ce53be716/src/courseware/course/Course.jsx#L134-L135
>
> When converting `defaultProps` to default parameters during the RQ conversion and the parts of the frontend-base conversion I worked on I avoided using `null` as much as possible so our types could use `?` instead of `| null` (which feels awkward to me). I found very few places where `undefined` vs `null` issues prevented that.
>
> For this PR specifically it'd be great to update `Course.jsx` to not default the `unitId` param to `null` (and instead just not set a default), then we could use
>
> ```suggestion
>   unitId?: string;
> ```
>
> here and throughout the other types in this PR.
>
> I also think it's worth making a follow-up issue to do a "did we port a `null` `defaultProp` literally?" sweep.

The links, checked after posting: the first is `unitId = null,` (line 21 at 494c7a7819). The second's range, lines 134 to 135 at 6a98e18b8a, is `Course.defaultProps = {` and `courseId: null,`; `unitId: null,` is line 137 there.

For the pass over the author's answer, from the bullets above: the two refs that start at `null` and are compared with `unitId` (`SidebarContext.tsx` lines 78 and 80, `useUnitShiftBehavior.ts` line 48, `useSidebarSync.ts` line 51); what `Course.jsx` lines 78 and 79 hand to the two slots it renders itself, whose props are `unitId: string | null`; the `= null` defaults in `Sequence.jsx` line 50 and `SequenceContent.jsx` line 16, which the comment does not name; the README's "`unitId` is `null`" line and `SidebarAvailabilityContext`'s comment; the commit's BREAKING CHANGE line. The follow-up issue for the sweep is not filed.


Answered 2026-12-11 16:19 UTC by arbrandes (https://github.com/openedx/frontend-app-learning/pull/2292#discussion_r4890512337) with 750397b27f and openedx/frontend-app-learning#2296; entry 3 reads the commit.

### 3. Does 750397b27f do what the `unitId` thread asked, and what does it leave?

Status: posted https://github.com/openedx/frontend-app-learning/pull/2292#discussion_r4891060001 (Brian, 2026-12-11 17:03 UTC, a reply on the entry 2 thread: his own words, then a Claude-generated part under a note block; the text is `reply-unitid-thread.md`). No reply yet. Before that: Claude's read (2026-12-11), then checked by running the tests and two probes ("Run" and "Routed run" below).
Rests on: `git show 750397b27f` whole; src/courseware/course/sidebar/hooks/useUnitShiftBehavior.ts whole, useSidebarSync.ts lines 19 to 80, src/courseware/course/sidebar/SidebarContext.tsx lines 60 to 150, src/courseware/course/Course.jsx lines 14 to 85, src/routes.tsx lines 93 to 130, src/pages/CoursewarePage.tsx lines 37 to 46, and the `unitId` prop lines of src/slots/CourseBreadcrumbsSlot, LearnerToolsSlot, CourseOutlineMobileSidebarTriggerSlot and AuxiliarySidebarTriggerSlot, all at 750397b27f.

arbrandes's reply, verbatim:

> Good catch, done in [750397b](https://github.com/openedx/frontend-app-learning/pull/2292/commits/750397b27f83a18e6fd997b3924f5881858be7a3). `Course` no longer defaults `unitId` to `null`, and it's `unitId?: string` throughout the sidebar now.
>
> One knock-on change: two refs in `SidebarProvider` used `null` to mean "no unit seen yet", so they now use `undefined` too. Because of that, `useUnitShiftBehavior` uses `isInitialLoadRef` to detect the first render, since `undefined` can't be told apart from a missing unit anymore.
>
> I opened #2296 for the wider sweep.

The commit is a third one on top of 5c29cd7442 (no rebase; d7479b41bf and 5c29cd7442 are `=` in `git range-diff`), ten files, +28/-28, co-authored by Claude.

As asked:

- `Course.jsx` line 21 is `unitId,` with no default.
- The six sidebar types are `unitId?: string`: `Props` in `SidebarContext.tsx`, `SidebarAvailabilityContext`, `SidebarContextValue`, and the `Params` of `useInitialSidebar`, `useSidebarSync` and `useUnitShiftBehavior`.
- The README line reads "`unitId` is `undefined`" and `SidebarAvailabilityContext`'s comment "`unitId` is absent on a sequence URL that names no unit".
- The follow-up issue exists: openedx/frontend-app-learning#2296, "Stop defaulting props to `null` where it was ported from `defaultProps`" (arbrandes, 2026-12-11 16:17 UTC, open, no labels, no assignee). It names `Sequence.jsx`, `SequenceContent.jsx`, `Unit/index.tsx`, `TabPage.tsx`, `LoadedTabPage.tsx`, the `upgrade-button` components and `SocialIcons.jsx`, and the `unitId: string | null` slot props under `src/slots/` with their READMEs.

The knock-on change:

- The two refs start `undefined`: `previousUnitIdRef = useRef<string>()` and `courseOutlineSetByUnitRef = useRef<string>()` (`SidebarContext.tsx` lines 78 and 80), typed `MutableRefObject<string | undefined>` in the two hooks; the five writes of `null` to `courseOutlineSetByUnitRef` in `useUnitShiftBehavior.ts` write `undefined`. The comment "Start null so first render triggers unit shift logic" is gone from line 78.
- `useUnitShiftBehavior.ts` line 48 goes from `if (previousUnitIdRef.current !== unitId) {` to `if (isInitialLoadRef.current || previousUnitIdRef.current !== unitId) {`. This is the one line that is not a `null` to `undefined` swap.

What line 48 changes. With the ref and the missing unit both `undefined`, `previousUnitIdRef.current !== unitId` gives the same answer for every pair of values as it did with both `null`: the swap maps `null` to `undefined` on both sides. So the comparison alone would have kept the behavior of 5c29cd7442 and of `master`, where a URL with no unit gives `null !== null`, the branch does not run, and "that logic waits for the unit" (entry 2). The added `isInitialLoadRef.current ||` makes the branch run on the first effect whatever `unitId` is. On a URL with a unit nothing differs: the branch ran on the first effect before, and `isInitialLoadRef` is `false` from then on (line 55 is its only write, lines 48, 53 and 54 its only reads). On a URL with no unit, read from the code:

- The first effect runs the branch with `unitId` `undefined`: `hasUserToggledRef` is reset, `isInitialLoadRef` becomes `false` (line 55), and on a wide viewport with the sidebar not closed by the user the three cases run, which can call `setCurrentSidebar` and `setSidebarId` before any unit is known (lines 88 and 89, 105 and 106, 112 and 113).
- When the unit arrives, `undefined !== unitId` runs the branch again, now with `wasInitialLoad` `false`. Lines 73, 91 and 114 then write the unit into `courseOutlineSetByUnitRef` where an initial load writes `undefined`, and `useSidebarSync.ts` lines 49 to 52 skip its sync while the course outline is current and `courseOutlineSetByUnitRef.current === unitId`. That is the sync its own comment keeps for the first load: "On initial load, allow data to trigger switching from COURSE_OUTLINE to RIGHT panels". Before this commit the unit's arrival was the initial load.

arbrandes's stated reason is that "`undefined` can't be told apart from a missing unit anymore". On this read `null` could not be told apart from a missing unit before either: the ref started `null` and a missing unit was `null` (entry 2's enumeration, `Course.jsx` line 21 as the only non-test source).

Not established: whether a learner gets there. It needs `Course` mounted while the URL has no unit and still mounted when the redirect adds one. `CoursewareContent` renders `<CoursewareRedirects />` beside `<TabPage>`, whose children render once the course metadata resolves, and the redirect rules wait on other queries (entry 2); `routes.tsx` has three route objects (index, `:sequenceId`, `:sequenceId/:unitId`) with the same lazy `CoursewarePage`. Whether the component stays mounted across those routes was not traced further and nothing was run. No test covers it: 750397b27f's test changes are seven swapped lines in `useUnitShiftBehavior.test.js` and `useSidebarSync.test.js`, and no test of the hook has `isInitialLoadRef` `true` with a missing unit. The commit's type is `refactor:`.

What it leaves, from entry 2's list:

- `Course.jsx` now hands `undefined` on a URL with no unit to the four slots it renders itself (lines 66, 74, 78, 79). `CourseBreadcrumbsSlot` declares `unitId?: string | null`; `LearnerToolsSlot`, `CourseOutlineMobileSidebarTriggerSlot` and `AuxiliarySidebarTriggerSlot` declare `unitId: string | null`, in the type and in the README, and `Course.jsx` is not type-checked against them. This follows from what Brian's comment asked of `Course.jsx`. #2296's body calls the slot prop change breaking ("a widget that checks `unitId === null` would stop matching") and lists it as left; for these three slots the value changes in this commit and the declared type does not. `Sequence.jsx` line 50 and `SequenceContent.jsx` line 16 still default `unitId = null`, so what is rendered under `Sequence` still gets `null`; which of the other six slots of entry 2's list sit under it was not traced.
- 5c29cd7442 is unchanged, so its message still says "BREAKING CHANGE: `isAvailable` may receive a `null` `unitId`", which the head no longer does.
- `LockPaywall.test.jsx` line 22 still renders `<SidebarProvider unitId={null}>` (a `.jsx` test, not type-checked).

Run (2026-12-11, on Brian's word: "unless you think running the code/tests might help provide more context in which case let's do that to see if it changes your mind"). It does not change the read; it removes one unknown. At 750397b27f, after `bin/review sync` and `npm ci`:

- `npm run test -- src/courseware src/slots` as committed: 96 suites, 837 tests pass.
- The same with line 48 back to `if (previousUnitIdRef.current !== unitId) {`: the same 96 suites and 837 tests pass. So no test in those two directories relies on the branch running on a first render with no unit, and a failing test is not why the condition was added. Every test render of `SidebarProvider` found by `git grep` is under those two directories; the rest of the suite was not run.
- A probe, `patches/unit-shift-probe.test.js` (a throwaway test file run from `src/courseware/course/sidebar/hooks/`, removed from the code worktree afterwards): `useUnitShiftBehavior` with the provider's starting refs, a wide viewport, the sidebar not closed by the user and no panel available, first with no unit and then with `unit-1`; then `useSidebarSync` on `unit-1` with the course outline current and `initialSidebar` a panel, using the ref the first hook left.

| | 5c29cd7442's hooks, `null` | the head's hooks, condition removed, `undefined` | 750397b27f as committed |
|---|---|---|---|
| Course outline open, first effect with no unit: `isInitialLoadRef` after | `true` | `true` | `false` |
| The unit arrives: `courseOutlineSetByUnitRef` after | `null` | `undefined` | `'unit-1'` |
| `useSidebarSync` once a panel is available | `setCurrentSidebar('DISCUSSIONS')` | `setCurrentSidebar('DISCUSSIONS')` | no call |
| Nothing open, first effect with no unit | no call, `isInitialLoadRef` `true` | no call, `isInitialLoadRef` `true` | `setCurrentSidebar('COURSE_OUTLINE')`, `setSidebarId('course-123', 'COURSE_OUTLINE')`, `isInitialLoadRef` `false` |

The first two columns agree on every row, which is the parity the read claimed; the third differs on every row. Still not established: whether `Course` is mounted while the URL has no unit and stays mounted when the redirect adds one, so whether a learner reaches any of this. The probe drives the two hooks directly, not `SidebarProvider` in a routed page.

Brian, 2026-12-11, on the reply: no change is asked for, "just want to reach a shared understanding on the thread"; the Claude part opens with a note block reading "The rest of this comment was generated by Claude" ("feels good"), under his own words, and carries the three-column table.

Routed run (2026-12-11, on Brian's question whether the reply's "Not checked: whether `Course` is in fact mounted while the URL has no unit and stays mounted when the redirect adds one" could be checked). It can, and the answer is yes for some page loads.

From the code, what each side waits on. `Course` renders once `TabPage`'s two queries are no longer pending, the course-home metadata and the courseware metadata (`TabPage.tsx` lines 60 to 65, `CoursewareContainer.tsx` line 83). The redirects render a `<Navigate replace>` beside it (`CoursewareRedirects.tsx` line 193). On a sequence URL the rule needs only the sequence metadata (`getSequenceUnitRedirect`, lines 94 to 105), a third request, so the order is whichever answers first. On a course root URL the resume lookup is enabled only once `useIsCourseLoaded` is true (line 33; courseware metadata, course-home metadata and the minimal outline, `apiHooks.ts` lines 99 to 105), which is more than `Course` needs, so there `Course` is up with no unit before the lookup is even sent.

The probe, `patches/route-probe.test.jsx`: the setup of `CoursewareContainer.test.jsx` (the real route array through `renderBrowserRoutes`, mocked requests, `Unit` mocked as that suite does), with `useUnitShiftBehavior` wrapped to record every call: which `SidebarProvider` instance (by the identity of its `isInitialLoadRef`), `unitId`, and the refs as that render saw them. Four loads: S1 a sequence URL with every request answered at once, S2 the same with the sequence metadata 300ms late, S3 the same with the two course metadata requests 300ms late, S4 the course root URL with a resume block. Outputs: `patches/route-probe-output-as-committed.txt` (jsdom's default width, where the provider is full screen), `route-probe-output-wide-as-committed.txt` and `route-probe-output-wide-check-removed.txt` (`window.innerWidth` 1400).

| load | does the provider see no unit first? | same provider when the unit arrives? | `courseOutlineSetByUnitRef` at the end, 1400 wide, as committed | the same, condition removed |
|---|---|---|---|---|
| S1 sequence URL, all at once | no, its first render has the unit | n/a | `undefined` | `undefined` |
| S2 sequence URL, sequence metadata late | yes | yes | the unit | `undefined` |
| S3 sequence URL, course metadata late | no | n/a | `undefined` | `undefined` |
| S4 course root URL | yes | yes | the unit | `undefined` |

In S2 and S4 as committed, `isInitialLoadRef` is already `false` on a render that still has no unit; with the condition removed it is still `true` on the first render that has the unit. So as committed the state a page load ends in depends on the entry URL and on which request answers first, and with the condition removed all four loads end the same. In every load the provider instance is one and the same from first render to last: the redirect from `:sequenceId` or the index route to `:sequenceId/:unitId` does not remount it.

Limits: jest and jsdom with mocked requests, not a browser against a running `openedx-platform`. No sidebar widget was registered, so what a learner would see differ (the sidebar not switching from the course outline to a panel once one is available) is shown only by the hook-level probe above, row 3.

Seen on the way, not looked into: at 1400 wide S2 trips the suite's no-`console.error` rule in both variants, on a PropTypes warning, "The prop `activeUnitId` is marked as required in `SidebarSequence`, but its value is `undefined`", from the course outline tray rendering while there is no unit. `SidebarSequence.jsx` is not among the files 750397b27f changes; whether `master` warns the same way with `null` was not run.

Posted (2026-12-11 17:03 UTC): https://github.com/openedx/frontend-app-learning/pull/2292#discussion_r4891060001, Brian's reply on the thread, as `reply-unitid-thread.md` has it. What the draft went through before it, all on Brian's reading of it: the table's columns reordered to before, as committed, and the comparison without the added condition, because with the comparison in the middle he read the last column as a proposed state ("which made it seem like the state we're *proposing* was changing behavior as opposed to the state we're currently in"); the third row tied to the row above it, with the reason its middle cell differs; a paragraph saying `isInitialLoadRef` is already on `master` and only its use in the line 48 condition is new; "an LMS" replaced by `openedx-platform`. The fold around the Claude-generated part is his, added when posting.
