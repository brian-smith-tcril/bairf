# Run 2: detection flags over source only

2026-12-02. Same clone (`openedx/frontend-app-learning` `master` at `ed620369a49b8d51ea409b818fe41c69a3ac2011`) and tool (`jscpd@5.4.3`) as run 1.

## Scope

`src/` with this `--ignore`:

```
**/*.test.*,**/*.md,**/__factories__/**,**/__mocks__/**,**/tests/**,**/test-data/**,**/setupTest.js,**/testUtils.tsx
```

jscpd analyzes 365 files, 24315 lines, 116499 tokens. `git ls-files` has 437 `js`/`jsx`/`ts`/`tsx`/`scss`/`svg` files left after the same exclusions; the file count moves with `--min-tokens` (300 at 100, 382 at 30), which is consistent with the gap being files below the token minimum; not checked file by file.

Defaults, from `--debug`: `min_tokens` 50, `min_lines` 5, `mode` mild, everything else off.

## One flag at a time

| Run | Flags | Clones | Kinds | Duplicated lines |
|---|---|---:|---|---|
| base | none | 8 | 8 exact | 107 (0.44%) |
| strict | `--mode strict` | 8 | 8 exact | 107 (0.44%) |
| weak | `--mode weak` | 8 | 8 exact | 107 (0.44%) |
| crossfmt | `--cross-formats js-ts` | 9 | 9 exact | 120 (0.50%) |
| gap3 | `--max-gap-lines 3` | 7 | 6 exact, 1 similar | 107 (0.44%) |
| gap10 | `--max-gap-lines 10` | 7 | 6 exact, 1 similar | 107 (0.44%) |
| literals | `--ignore-literals` | 39 | 7 exact, 32 renamed | 693 (2.85%) |
| idents | `--ignore-identifiers` | 59 | 2 exact, 57 renamed | 755 (3.11%) |
| idents-blind | `--ignore-identifiers=blind` | 65 | 1 exact, 64 renamed | 866 (3.56%) |
| idents-literals | `--ignore-identifiers --ignore-literals` | 232 | 2 exact, 230 renamed | 4819 (19.82%) |
| idents-literals-x | the same plus `--cross-formats js-ts` | 234 | 2 exact, 232 renamed | 4958 (20.45%) |
| sim80 | `--similarity` (0.8) | 24 | 8 exact, 16 similar | 302 (1.24%) |
| sim70 | `--similarity=0.7` | 42 | 8 exact, 34 similar | 516 (2.12%) |
| sim60 | `--similarity=0.6` | 63 | 8 exact, 55 similar | 871 (3.58%) |
| tok30 | `--min-tokens 30 --min-lines 3` | 71 | 71 exact | 549 (2.25%) |
| tok100 | `--min-tokens 100` | 0 | | 0 |

The base 8 are the 8 source + source clones of run 1.

## What each flag added

- `--mode`: nothing. `strict` analyzes 2 more files.
- `--cross-formats js-ts`: one clone, `course-home/dates-tab/UpgradeToCompleteAlert.jsx:39-51` and `course-home/suggested-schedule-messaging/UpgradeToShiftDatesAlert.tsx:47-59` (13 lines, 67 tokens).
- `--max-gap-lines`: merges the two `CourseInProgress.jsx` / `CourseNonPassing.jsx` exact clones into one `similar` clone, lines 18-45 in both, similarity 0.879. Nothing new.
- `--ignore-literals`: 15 of the 32 renamed clones are between `messages.ts` files (`defineMessages` blocks that differ only in strings), 2 are in `target.svg` and `style.scss`, 3 are `Calculator.jsx` overlapping itself a few lines down. The rest: `Calculator.jsx:217-231` against four later ranges of the same file, `UpgradeBullets.jsx:49-65` against `:73-89` and `:97-113`, `AbandonTour.jsx:6-22` against `CoursewareTour.jsx` and `ExistingUserCourseHomeTour.jsx`, `AccessExpirationAlert.jsx:78-95` against `:97-114`, `CurrentGradeTooltip.jsx:50-58` against `:59-67`.
- `--ignore-identifiers` (consistent): 37 cross-file, 12 between two `slots/*/index.tsx`, 6 same-file, 4 a file overlapping itself one line down (`slots.tsx:13-19` / `14-20`, `app.ts:11-24` / `12-25`, `course-home/dates-tab/utils.jsx`, `course-home/data/apiHooks.ts:155-164` / `160-169`). The low end (50 tokens) is component preamble: `CourseDates.jsx:9-17` and `CourseTools.jsx:12-20` are two imports, `useIntl()`, `useCourseId()` and a `useCourseHomeMeta(...)` read.
- `--ignore-identifiers=blind`: 6 more than consistent on balance: slot + slot 12 to 18, self-overlap 4 to 6, cross-file 37 to 35.
- Both ignore flags together: 232 clones, of which 87 are between `messages` files and 27 are a file overlapping itself.
- `--similarity`: a different detector (method `ast`, whole functions). At 0.8, 11 of the 16 pairs score 1.0. Lowering to 0.6 adds 21 pairs over 0.7; of the 8 lowest-scoring, 4 put `slots/CourseOutlineSidebarHeadingSlot/index.tsx:12-27` or `CourseOutlineSidebarCompletionIconSlot/index.tsx:15-27` against an unrelated component, and one is `NextButton.jsx:14-71` against `PreviousButton.jsx:12-64` at 0.6.
- `--min-tokens 30 --min-lines 3`: 63 more exact clones. The largest additions are the first ten lines of two files (`CourseInProgress.jsx:1-10` and `CourseNonPassing.jsx:1-10`, `NextButton.jsx:1-10` and `PreviousButton.jsx:1-10`, 48 tokens each) and `CourseStartAlert.jsx:30-41` against `CourseEndAlert.jsx:23-35` (46 tokens). It also reports `ShiftDatesAlert.tsx:48-52` and `UpgradeToShiftDatesAlert.tsx:43-47` (5 lines, 54 tokens), which the base run with `min_lines` 5 and `min_tokens` 50 does not; not looked into.

## Findings read against the code

Checked with `diff` or by reading both ranges.

1. `courseware/course/course-exit/CourseInProgress.jsx` and `CourseNonPassing.jsx`: both 69 lines, 13 `diff` hunks. The differences are the tab-URL hook (`useDatesTabUrl` / `useProgressTabUrl`), the variant string (`'in_progress'` / `'nonpassing'`), four message keys, the click-event name, and three `className` values. Similarity 0.89 over lines 18-67.
2. `generic/upgrade-button/UpgradeButton.jsx` and `UpgradeNowButton.jsx`: similarity 0.83 over lines 8-43 and 8-41 (run 1 has the line-level differences for 8-27).
3. `product-tours/AbandonTour.jsx`, `CoursewareTour.jsx`, `ExistingUserCourseHomeTour.jsx`: similarity 1.0 over lines 6-20. `AbandonTour` against `CoursewareTour` differs in the function name, message id and text, `placement`, `target` and `tourId`.
4. `pages/DatesPage.tsx`, `LivePage.tsx`, `OutlinePage.tsx`: similarity 1.0 over lines 7-14. `DatesPage` and `LivePage` differ in the `tabSlug` string and which slot component is rendered.
5. Context hooks: `useCoursewareSearch` (`CoursewareSearchContext.tsx:25-31`), `useSidebar` (`courseware/course/sidebar/useSidebar.ts:19-25`), and the matching ranges in `generic/ToastContext.tsx:35-41` and `product-tours/TourContext.tsx:90-96`, similarity 1.0: `useContext`, throw when empty, return. The first two differ in the context, the return type and the error text.

Not read against the code: `UpgradeBullets.jsx:48-69` / `72-93` (1.0), `alerts/course-start-alert/hooks.js:16-34` / `37-57` (0.84), `product-tours/data/apiHooks.ts:23-30` / `32-39` (1.0), `AuxiliarySidebarSlot` / `AuxiliarySidebarTriggerSlot` (1.0), `pages/AccessDeniedPage.tsx:9-18` / `CourseExitPage.tsx:13-24` (0.81), `ViewCoursesButton.tsx:8-21` / `shared/links.jsx:10-25` (0.80), and the rest of the lists.

## File pairs flagged by both detectors

The token detector (base, `--ignore-identifiers`, `--ignore-literals`, `--cross-formats`) and the `ast` detector (`--similarity=0.7`) are the two independent methods. With `messages`, `svg`, `scss` and self-overlap clones removed there are 72 distinct file pairs across those runs; these are the ones both detectors flag, with the highest similarity and the largest clone in tokens:

| Similarity | Tokens | Pair |
|---:|---:|---|
| 0.89 | 306 | `courseware/course/course-exit/CourseInProgress.jsx`, `CourseNonPassing.jsx` |
| 0.83 | 110 | `generic/upgrade-button/UpgradeButton.jsx`, `UpgradeNowButton.jsx` |
| 0.76 | 78 | `course-home/data/api.ts` against itself |
| 0.73 | 86 | `course-home/data/apiHooks.ts` against itself |
| 0.73 | 71 | `course-home/data/apiHooks.ts`, `courseware/data/apiHooks.ts` |
| 1.0 | 79 | `generic/upgrade-bullets/UpgradeBullets.jsx` against itself |
| 1.0 | 73 | `slots/AuxiliarySidebarSlot/index.tsx`, `slots/AuxiliarySidebarTriggerSlot/index.tsx` |
| 0.74 | 73 | `slots/ProgressTabCertificateStatusMainBodySlot/index.tsx`, `slots/ProgressTabCertificateStatusSidePanelSlot/index.tsx` |
| 1.0 | 63 | `product-tours/AbandonTour.jsx`, `CoursewareTour.jsx` |
| 1.0 | 63 | `product-tours/AbandonTour.jsx`, `ExistingUserCourseHomeTour.jsx` |
| 1.0 | 61 | `course-home/courseware-search/CoursewareSearchContext.tsx`, `product-tours/TourContext.tsx` |
| 1.0 | 55 | `course-home/courseware-search/CoursewareSearchContext.tsx`, `generic/ToastContext.tsx` |

Three base pairs have no `ast` match at 0.7: the `enrollment-alert` / `private-course-alert` `hooks.js`, `Course.jsx` / `Sequence.jsx`, and `LogistrationAlert.jsx` / `PrivateCourseAlert.jsx`.

## `--dashboard` on the same file set

- Health B, 71/100: duplication 94, complexity 92, dead code 42.
- Most complex files: `courseware/data/apiHooks.ts` (92), `courseware/CoursewareRedirects.tsx` (58), `course-home/data/api.ts` (50), `course-home/data/apiHooks.ts` (47), `courseware/course/sequence/Sequence.jsx` (38).
- Dead code: 10.05% unused lines, 137 findings (31 unused-file, 20 unused-export, 7 unused-symbol, 79 unused-import).

The dead-code list has false positives as run. Of its five largest `unused-file` findings, two were checked and both are imported:

- `course-home/progress-tab/grades/grade-summary/GradeSummaryTable.jsx` is imported by `GradeSummary.jsx`, which `slots/ProgressTabGradeBreakdownSlot/index.tsx` imports as `@src/course-home/progress-tab/grades/grade-summary/GradeSummary`.
- `course-home/progress-tab/grades/messages.ts` is imported as `'../messages'` by five files under `grades/course-grade/`.

The chain to both runs through an `@src/...` import. Whether jscpd fails to resolve the `@src` alias was not tested; the scan also had tests excluded and no `node_modules`.
