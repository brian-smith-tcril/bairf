# Review: openedx/frontend-app-learning#2233 — feat: Pathway progress page [FC-0137]

https://github.com/openedx/frontend-app-learning/pull/2233

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

Fourth of a five-PR stack by ChrisChV (open-craft fork), all against `master`: #2159 (the pathways strip, landed 2026-12-12) → #2231 (the pathway pages and tabs, landed 2026-12-16 at 21:27 UTC as 9d08ebf571) → #2232 (achievements, open, its review next door) → #2233 → #2268 (outline, open). What the body says it adds: the content of the Progress tab of the pathway pages, a completion card "with a donut showing the completed items of the pathway", a grades table "with the progress, pass grade and current grade of each item, and a link to its details", and a side card "that links to the Achievements tab, or says that none have been earned yet". Two screenshots (not viewed). The body asks to "Review only the changes of this PR" through a compare link, `chris/fal-4398-pathway-achievements-page...chris/fal-4398-pathway-progress-page`, twice, and its "Depends on" line is #2232. It links issue openedx/frontend-app-learning#2166 (not read) and a Figma node (not opened). There is no backend: the testing instructions apply `dev-pathway-dummy-data-1.patch`, then `dev-pathway-no-achievements-dummy-data-1.patch` for the side card's empty state (neither downloaded; whether they apply at this head is not checked). Declared TODO: the backend. The body discloses Claude Opus 5.5 for review and tests.

2026-12-18 06:15 UTC, effort opened on Brian's word ("ok, let's open the review effort for 2233"). Head b62059bb52, not pushed since 2026-12-03 at 20:26 UTC. The branch is behind everything under it. Its merge base with `master` (9d08ebf571) is 9b69394f04, `master..b62059bb52` is 45 commits with #2159's, #2231's and #2232's unsquashed ones among them, and against `master` the PR is 91 files, +3369/-58 (three-dot). GitHub: mergeable conflicting, merge state dirty; `git merge-tree origin/master b62059bb52` conflicts in 24 files. It holds #2232 as of 36011a7418 (the merge 538b948 of 2026-12-03); #2232's head 6e408903bb has 29 commits that are not here, and `git merge-tree 6e408903bb b62059bb52` conflicts in two files, `src/pages/PathwayProgressPage.tsx` and `src/style.scss`. So the diff that can be read as this PR's own is 36011a7418..b62059bb52, which is what the body's compare link shows: 26 files, +872/-12. The commits in the head and in neither `master` nor #2232's head, oldest first: 3c44f00 `feat: add the pathway progress page with its completion, grades and a link to its achievements` (2026-12-01), ed6d93d `feat: Update code with review feedback`, 02be9a2 `refactor: use the pathway tab slug constant in the progress page`, 538b948 (merge of #2232's branch, 2026-12-03), d616d50 `refactor: import i18n from frontend-base in the pathway progress page`, 755bd8f `refactor: render the pathway progress inside the progress page frame`, b62059b `fix: point the pathway grade details to the course progress under Learning` (2026-12-03).

The 26 files: sixteen new under `src/pathways/pathway-progress/` (`PathwayProgress.tsx` +55, `PathwayGrades.tsx` +88, `AchievementsInfo.tsx` +42, `messages.ts` +76, and tests for the first three, +48, +67 and +34; under `pathway-completion/`, `PathwayCompletion.tsx` +31, `PathwayProgressDonut.tsx` +28, `PathwayProgressDonut.scss` +21, `messages.ts` +26 and two tests, +21 and +35; under `progress-ring/`, `PathwayProgressRing.tsx` +43, `PathwayProgressRing.scss` +27 and a test, +35); `src/pages/PathwayProgressPage.tsx` +14/-4 and a new `PathwayProgressPage.test.tsx` +53, with two lines removed from `PathwayPages.test.tsx`; `src/style.scss` +2; and the data layer under `src/pathways/data/`: `api.ts` +15/-1, `apiHooks.ts` +10/-1, `types.ts` +15, `api.test.ts` +10/-1, `apiHooks.test.tsx` +29/-1 and `__fixtures__/pathways.ts` +47/-2.

GitHub: review decision review required; reviews requested of kdmccormick and Brian (by ChrisChV, 2026-11-24); rpenido approved on 2026-11-24 after his review of 2026-11-16, whose nine threads ChrisChV answered with 2f4bc22 on 2026-11-17, all resolved; all six checks pass on b62059bb52; labels "open-source-contribution", "product review" and "waiting for eng review". Eleven threads, two unresolved, both rpenido's of 2026-12-10 asking Brian whether a component belongs in Paragon, both answered by Brian the same day (entry 1). None of the threads is Brian's.

Read so far: the PR body, the last 25 timeline items, the two unresolved threads whole and the first lines of each comment in the nine resolved ones, the own commit list and the file stat of 36011a7418..b62059bb52. The diff is not read, nothing is run, and `npm ci` has not been run in the code worktree yet. Open and Brian's: whether a pass happens at this head on 36011a7418..b62059bb52, or waits for ChrisChV to bring the branch onto #2232's head or `master`.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-18 | 9b69394f04 | b62059bb52 | effort opened: the PR body, the last 25 timeline items, the eleven threads (the two unresolved whole), the own commit list and the file stat of 36011a7418..b62059bb52, `git merge-tree` against `master` and against #2232's head 6e408903bb, checks and review state from GitHub. The diff not read, not run, suite not run | none |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Do `PathwayProgressRing` and `PathwayProgressDonut` belong in Paragon?

Status: posted https://github.com/openedx/frontend-app-learning/pull/2233#discussion_r4876966680 and https://github.com/openedx/frontend-app-learning/pull/2233#discussion_r4876095402 (Brian, 2026-12-10, his own words, before this effort, nothing drafted here; replies on rpenido's two threads, both still unresolved)

Rests on: the two threads as of 2026-12-18 06:15 UTC; neither component's source read here (b62059bb52)

rpenido's question, on `progress-ring/PathwayProgressRing.tsx` line 15 and `pathway-completion/PathwayProgressDonut.tsx` line 11, both 2026-12-10: "@brian-smith-tcril Do you think this belongs to Paragon?"

Brian on the ring, 18:12 UTC: "I think that'd be a good idea! We have https://paragon-openedx.netlify.app/components/progressbar/ which is currently just a react-bootstrap component passthrough, but supporting other ways to display progress (such as a ring) would be great!"

Brian on the donut, 17:00 UTC: "I think so! We already have [`CompletionDonutChart` in `frontend-app-learning`](https://github.com/openedx/frontend-app-learning/blob/master/src/course-home/progress-tab/course-completion/CompletionDonutChart.jsx), so building out a shared component that can be used by both would be great from a consistency perspective!"

No reply from ChrisChV or rpenido on either thread since. Not asked or answered there: whether moving either to Paragon is wanted before this PR lands, and whether a Paragon issue exists for it (not searched).
