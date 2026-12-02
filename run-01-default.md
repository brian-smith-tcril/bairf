# Run 1: jscpd defaults over frontend-app-learning `src/`

2026-12-02.

## Setup

- Target: `openedx/frontend-app-learning` `master` at `ed620369a49b8d51ea409b818fe41c69a3ac2011` (blobless clone, no `npm ci`, so no `node_modules`).
- Tool: `jscpd@5.4.3`, node v24.22.3, installed in a scratch directory with a `"jscpd": "jscpd"` script.
- The repo has no `.jscpd.json`.
- Command, from the tool directory:

  ```
  npm run --silent jscpd -- <clone>/src --reporters console,json --output <out> --no-colors --no-tips
  ```

  No detection options: default `--min-lines`, `--min-tokens`, `--mode`. Exit 0, 375 ms.

## Totals (jscpd's table)

| Format     | Files | Lines | Tokens | Clones | Duplicated lines | Duplicated tokens |
|------------|------:|------:|-------:|-------:|------------------|-------------------|
| diff       | 47    | 2048  | 10523  | 53     | 488 (23.83%)     | 2953 (28.06%)     |
| javascript | 61    | 4793  | 26082  | 8      | 81 (1.69%)       | 474 (1.82%)       |
| json       | 1     | 570   | 1731   | 0      | 0                | 0                 |
| jsx        | 203   | 25874 | 155939 | 111    | 1296 (5.01%)     | 7648 (4.90%)      |
| markdown   | 52    | 4079  | 27495  | 14     | 269 (6.59%)      | 931 (3.39%)       |
| markup     | 2     | 42    | 310    | 0      | 0                | 0                 |
| scss       | 12    | 1041  | 5273   | 0      | 0                | 0                 |
| tsx        | 204   | 13465 | 86719  | 42     | 358 (2.66%)      | 2518 (2.90%)      |
| typescript | 98    | 6799  | 33385  | 2      | 46 (0.68%)       | 114 (0.34%)       |
| Total      | 680   | 58711 | 347457 | 230    | 2538 (4.32%)     | 14638 (4.21%)     |

- All 230 clones are kind `exact`.
- The `diff` format is the fenced `diff` code blocks inside `README.md` files, not `.diff` files: every file in a `diff` clone ends in `.md`.
- 124 of the 230 clones have both fragments in the same file.

## Who the clones are between

Classified by file name from the JSON report (my classification, not jscpd's): `.md` is docs; `.test.`, `__factories__`, `__mocks__`, `src/tests/`, `setupTest` are test; the rest is source. Line and token counts are sums over clones, so overlapping clones count twice; they do not match jscpd's de-duplicated "Duplicated lines".

| Pair            | Clones | Lines (summed) | Tokens (summed) |
|-----------------|-------:|---------------:|----------------:|
| test + test     | 154    | 1656           | 10172           |
| docs + docs     | 67     | 842            | 3884            |
| source + source | 8      | 107            | 522             |
| source + test   | 1      | 18             | 60              |

## The 8 source + source clones

| Lines | Tokens | First                                                              | Second                                                                  |
|------:|-------:|--------------------------------------------------------------------|-------------------------------------------------------------------------|
| 20    | 67     | `generic/upgrade-button/UpgradeButton.jsx:8-27`                    | `generic/upgrade-button/UpgradeNowButton.jsx:8-27`                      |
| 16    | 92     | `courseware/course/course-exit/CourseInProgress.jsx:30-45`         | `courseware/course/course-exit/CourseNonPassing.jsx:30-45`              |
| 15    | 52     | `course-home/data/api.ts:276-290`                                  | `course-home/data/api.ts:297-309`                                       |
| 13    | 83     | `course-home/outline-tab/alerts/enrollment-alert/hooks.js:11-23`   | `course-home/outline-tab/alerts/private-course-alert/hooks.js:8-19`     |
| 13    | 57     | `course-home/outline-tab/alerts/logistration-alert/LogistrationAlert.jsx:21-33` | `course-home/outline-tab/alerts/private-course-alert/PrivateCourseAlert.jsx:46-56` |
| 12    | 58     | `generic/upgrade-button/UpgradeButton.jsx:46-57`                   | `generic/upgrade-button/UpgradeNowButton.jsx:44-55`                     |
| 11    | 53     | `courseware/course/course-exit/CourseInProgress.jsx:18-28`         | `courseware/course/course-exit/CourseNonPassing.jsx:18-28`              |
| 7     | 60     | `courseware/course/Course.jsx:30-36`                               | `courseware/course/sequence/Sequence.jsx:64-69`                         |

The one source + test clone: `widgets/DiscussionsSidebar/app.test.tsx:17-34` and `widgets/DiscussionsSidebar/app.tsx:43-60` (18 lines, 60 tokens).

## Where the test and docs duplication sits

Duplicated lines summed per file pair, top entries:

- 355 lines, 21 clones: `course-home/progress-tab/ProgressTab.test.jsx` against itself
- 305 lines, 24 clones: `course-home/outline-tab/OutlineTab.test.jsx` against itself
- 109 lines, 12 clones: `courseware/data/apiHooks.test.tsx` against itself
- 75 lines, 11 clones: `course-home/data/apiHooks.test.tsx` against itself
- 71 lines, 9 clones: `courseware/CoursewareContainer.test.jsx` against itself
- 68 lines, 2 clones: `slots/ProgressTabCertificateStatusMainBodySlot/README.md` and `slots/ProgressTabCertificateStatusSidePanelSlot/README.md`
- 53 lines, 2 clones: `widgets/DatesTab/README.md` and `widgets/LiveTab/README.md`; the same 42-line block (`DatesTab/README.md:37-78`) also matches `widgets/OutlineTab/README.md:40-81` and `widgets/ProgressTab/README.md:40-81`
- 51 lines, 1 clone: `slots/CourseExitSlots/README.md:61-111` and `slots/CourseHomeSectionOutlineSlot/README.md:60-95`

Largest single test clone: `ProgressTab.test.jsx:302-338` and `:344-380` (37 lines, 127 tokens).

## What "exact" means here (one clone checked)

`UpgradeButton.jsx:8-27` against `UpgradeNowButton.jsx:8-27`, compared line by line with `diff`:

- Line 8 differs in the component name (`const UpgradeButton` / `const UpgradeNowButton`). The JSON bounds start the clone at column 20 and 23 of line 8, after the name, so the differing name is outside the clone.
- Line 17 differs in a comment's wording. The clone still counts as `exact`, so the default mode does not compare comment text.
- Line 27 differs (`<div>` / `<FormattedMessage`). The clone ends at column 7 of line 27, before the difference.

So a reported line range is a token range rounded out to whole lines, and its first and last lines can differ.

## Not tried

`--ignore-identifiers`, `--ignore-literals`, `--similarity`, `--max-gap-lines`, `--cross-formats js-ts`, `--mode`, `--skip-local`, `--dead-code`, `--complexity`, `--dashboard`, `--history`, the `html` reporter.
