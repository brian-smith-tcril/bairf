# Review: openedx/frontend-app-learning#2292 — feat!: let sidebar widgets check their own availability

https://github.com/openedx/frontend-app-learning/pull/2292

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

No pass over the diff yet. On 2026-12-10 Brian posted an opening comment at head fcb6d0136e (ledger 1): in favour of the change at a high level, and asking for the PR to be split into two commits. arbrandes force-pushed the split at 21:28 UTC and answered "@brian-smith-tcril, done!" (https://github.com/openedx/frontend-app-learning/pull/2292#issuecomment-7601047090): 0ff952cff7, `feat!: remove the discussions sidebar widget` (41 files, +61/-1100), then 41a852fb51, `feat!: let sidebar widgets check their own availability` (13 files, +470/-58), on the same base 817d7a41f1. The new head's tree is the old head's tree (9cda951611 for both fcb6d0136e and 41a852fb51), so the split changed no content. Read from GitHub at 22:03 UTC: all six checks pass, review decision review required, merge state blocked, reviews requested of Brian and diana-villalvazo-wgu, no review or thread from anyone. He picks the review back up on 2026-12-11.

2026-12-11: the code worktree is synced to 41a852fb51 (it was clean at fcb6d0136e; `npm ci` has not been run there yet). Brian started with the second commit, 41a852fb51, and his first question is `unitId` in `useInitialSidebar.ts` (ledger 2). Read so far: that commit's source changes under `src/courseware/course/sidebar/` for where `unitId` goes; its tests and READMEs only for the lines that mention `unitId`; 0ff952cff7 not at all. Nothing run.

2026-12-11 15:32 UTC: Brian posted his first inline comment, his own words, as a comment review with no body (https://github.com/openedx/frontend-app-learning/pull/2292#pullrequestreview-6301478489): on `useSidebarSync.ts` line 13, the `| null`s, asking for `Course.jsx` to stop defaulting `unitId` to `null` and for `unitId?: string` in the PR's types, with a follow-up issue for a sweep of `null` `defaultProps` ported literally (ledger 2, https://github.com/openedx/frontend-app-learning/pull/2292#discussion_r4889890303). Before it, at 10:56 UTC, arbrandes force-pushed a rebase onto `master` at 494c7a7819: d7479b41bf and 5c29cd7442, both `=` in `git range-diff 817d7a41f1..41a852fb51 494c7a7819..5c29cd7442`, with no comment beside it. GitHub after the comment: head 5c29cd7442, review decision review required, merge state blocked, review requested of diana-villalvazo-wgu and no longer of Brian, one thread, unresolved. The code worktree is still at 41a852fb51, clean; the new head is fetched, not synced. Waiting on arbrandes for the thread. Not read yet: the rest of the second commit beyond the `unitId` lines, its tests and READMEs, and the first commit.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-10 | 817d7a41f1 | fcb6d0136e | effort opened; no files read | PR comment by Brian asking for the two-commit split (ledger 1) |
| 2026-12-11 | 817d7a41f1 | 41a852fb51 | `bin/review sync` across the split (tree unchanged). In progress, Brian leading, second commit first: 41a852fb51's changes to `SidebarContext.tsx`, `auxiliarySidebarWidgets.ts`, `Sidebar.jsx`, `useSidebar.ts` and the three hooks, and `useInitialSidebar.ts`, `useUnitShiftBehavior.ts`, `useSidebarSync.ts` and `SidebarContext.tsx` whole at the head, for `unitId` (ledger 2); `Course.jsx`, `CoursewareContainer.tsx`, `CoursewarePage.tsx`, `routes.tsx` and `CoursewareRedirects.tsx` lines 1 to 90 for where the value comes from. Not run, suite not run | comment review by Brian, https://github.com/openedx/frontend-app-learning/pull/2292#pullrequestreview-6301478489 (15:32 UTC): one inline comment (ledger 2); the pass goes on |
| 2026-12-11 | 494c7a7819 | 5c29cd7442 | no sync (row added by hand; the code worktree stays at 41a852fb51), from a fetch of the PR head: `git range-diff` across the 10:56 UTC rebase, both commits `=`. Nothing new read | none |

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

