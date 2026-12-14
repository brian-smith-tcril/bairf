# Review: openedx/frontend-app-learning#2231 — feat: Pathway pages with tabs navigation [FC-0137]

https://github.com/openedx/frontend-app-learning/pull/2231

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

Second of a five-PR stack by ChrisChV (open-craft fork), all against `master`: #2159 (the pathways strip, review next door) → #2231 → #2232 (achievements) → #2233 (progress) → #2268 (outline). The body asks to "review only the changes of this PR" through a compare link, `chris/fal-4397-course-pathway-strip...chris/fal-4398-pathway-tabs`, and says it depends on #2159. What the body says it adds: the pathway pages at `/pathway/:pathwayId/outline`, `/progress` and `/achievements`; a pathway `TabPage` (header with the pathway title and provider, loading and error states, tabs navigation, footer); the tabs navigation (Outline, Progress, Achievements) inside a new `org.openedx.frontend.learning.pathway_tab_links.v1` slot; `deriveView` and the tab status type moved out of the course `TabPage` into `src/tab-page/utils.ts` and made generic; and a link on each pathway of the course pathways strip. The content of the Progress and Achievements tabs is the next PRs'. There is no backend: the page shows its error state until the body's `dev-pathway-tabs-dummy-data.patch` is applied (not downloaded; whether it still applies after the port is not checked). Declared TODOs: the backend, and the Outline tab's title being the pathway's category label. The body discloses Claude Opus 5.5 for review and tests.

2026-12-08, effort opened on Brian's word; body, comments, reviews and threads read, the diff not. Head ffcb4bcb98, which contains #2159's head cd6dbcf710. Its own range is cd6dbcf710..ffcb4bcb98: seven commits, one of them a merge of the #2159 branch, 50 files, +993/-79. Against `master` the PR is 68 files, +2103/-58, merge base 9b69394f04 (`master` is now 817d7a41f1). The own range touches the strip #2159 adds (`CoursePathwaysStrip.tsx`, `CoursePathwaysStrip.scss` +5, `MorePathwaysPopover.tsx` and their tests, for the links), the files #2159's entry 19 thread asks to make generic, so what that thread becomes changes this diff.

History: opened 2026-10-28 against the legacy MFE. rpenido requested changes on 2026-11-16 in eight threads: the three pathway routes rendered outside `PageWrap`, so no page analytics (suggestions wrapping each in `DecodePageRoute`); `aria-current` on the active tab link; `isPending` in place of the status flag's earlier name, for consistency with TanStack; a `PATHWAY_TAB_SLUGS` constant; the slot README's missing screenshots. ChrisChV answered each "Updated" with 1516856d57 on 2026-11-17, all eight are resolved, and rpenido approved on 2026-11-24. ChrisChV asked kdmccormick and Brian for review the same day. On 2026-12-01 arbrandes commented that `master` is now the frontend-base app (#2267) and features are ported there first; ChrisChV ported the branch on 2026-12-03 and said "Done!" at 18:15 UTC. The branch as it stands: 2fd9d73 (the feature) and bc679d0 (`feat: Update code with review feedback`), both committed 2026-12-01, the merge of the #2159 branch, then four port commits of 2026-12-03 (c201dd2 i18n and site config from frontend-base, 7f08df5 the slot migrated, 6bf7559 the routes, ffcb4bc `feat: show the pathway in the header of the pathway pages`). 1516856d57 is not among them, and rpenido's approval is of the pre-port code. Whether the eight review points survived the port is not checked.

GitHub now: review decision review required, kdmccormick's and Brian's reviews requested, merge state blocked, mergeable, all six checks pass, labels "open-source-contribution", "product review" and "waiting for eng review", no unresolved thread. No `npm ci` in the code worktree; nothing run.

2026-12-09 15:57 UTC: Brian posted a PR comment (https://github.com/openedx/frontend-app-learning/pull/2231#issuecomment-7557126566), his own words with the outline render tree and the node table of entry 7 marked as Claude-generated. It says the PR includes a refactor he would have titled "refactor: support non-course pages", that `TabPage` and `LoadedTabPage` should become generic, that a course component above them would naturally be `CourseTabPage` but that name is taken higher in the tree, and asks arbrandes where the `CourseTabPage` name came from. No review submitted, no inline comment drafted. Brian edited the comment at 18:23 UTC the same day, adding at the end: "Edit: Discussed with @arbrandes and `CoursePageWrapper` can be the new name for `CourseTabPage`. I can PR that rename." So the naming question is answered, off the PR (where they discussed it is not recorded here), and the rename is Brian's to PR. Read on 2026-12-10 16:46 UTC, a day late (the 2026-12-10 check-in first reported this PR as waiting on arbrandes, from this record): no PR or issue in openedx/frontend-app-learning mentions `CoursePageWrapper`; GitHub code search on the default branch has no hit for it and finds `CourseTabPage` in `src/pages/CourseTabPage.tsx` and six other files under `src/pages/`; `master` is 5bcb3bb5a9 (#2289, Brian's, merged 2026-12-10 15:58 UTC). Nothing else on the PR since the comment: head ffcb4bcb98, review decision review required, kdmccormick's and Brian's reviews requested, merge state blocked, eight threads all resolved, no reply to the comment from ChrisChV or anyone.

2026-12-10 19:45 UTC: the rename is up as https://github.com/openedx/frontend-app-learning/pull/2293 (Brian's, "refactor: rename CourseTabPage to CoursePageWrapper", head c51f8e41c5 on master 5bcb3bb5a9, effort `task/course-page-wrapper`): `src/pages/CourseTabPage.tsx` becomes `src/pages/CoursePageWrapper.tsx` and its six importers follow, nothing else. Open, not merged. #2231's diff at ffcb4bcb98 (2764 lines) has no line containing `CourseTabPage` and touches none of the seven renamed files (its `src/pages/` files are `PathwayAchievementsPage.tsx`, `PathwayOutlinePage.tsx`, `PathwayPages.test.tsx`, `PathwayProgressPage.tsx`), so the rename does not conflict with it.

Not started: any pass over the whole diff. Read so far: `src/tab-page/` and the pathway frame in the own range (entries 1 to 7). #2159 has not landed and waits on its entry 19 thread.

2026-12-10 21:14 UTC, from GitHub only: Brian commented on this PR at 19:51 UTC (https://github.com/openedx/frontend-app-learning/pull/2231#issuecomment-7598487445), "I got the rename PR out https://github.com/openedx/frontend-app-learning/pull/2293, that should open up the `CourseTabPage` name so we can make course/pathway specific versions of `TabPage`". arbrandes approved #2293 and merged it at 20:07 UTC as 722b48379e, so on `master` the name `CourseTabPage` is free. Nothing from ChrisChV since: head ffcb4bcb98, unchanged since 2026-12-03, review decision review required, kdmccormick's and Brian's reviews requested, no inline comment. The comment says what the name is free for; it does not ask ChrisChV in so many words to make `TabPage` and `LoadedTabPage` generic. #2159 under it moved to e7df5ac466 the same day (two commits answering Brian's two suggestions, his review re-requested), and this branch has neither those nor 001a2dcf19.

2026-12-11 05:23 UTC, from GitHub and a fetch of the PR head into the hub (no sync; the new commits read as their messages and file lists, no diff read; the code worktree is not on the PR branch but on the local branch `non-course-tab-pages` at fd32225, entry 5's commit on cd6dbcf710): ChrisChV answered Brian's two comments with the refactor. He merged `master` at 33f4c773e1, which has #2293's 722b48379e, into the branch (e58cd2c, 2026-12-11 00:04 UTC), pushed 43117ab, `refactor: make TabPage and LoadedTabPage generic and build CourseTabPage and PathwayTabPage on top of them` (00:27 UTC, 18 files, +445/-290, co-authored by Claude Opus 5.5), and commented at 00:29 UTC "@brian-smith-tcril I made the refactor in" the SHA (https://github.com/openedx/frontend-app-learning/pull/2231#issuecomment-7605341630). Then 17925ae6bb, `test: cover the pathway routes and drop an unused default from LoadedTabPage` (01:52 UTC; `src/routes.test.tsx` +16, `src/tab-page/LoadedTabPage.tsx` +1/-1), with no comment. 43117ab by file list: `src/tab-page/CourseTabPage.tsx` and `src/tab-page/CourseLoadedTabPage.tsx` are new; `src/tab-page/TabPage.tsx` and `LoadedTabPage.tsx` are changed; the two existing course tests are renamed to `CourseTabPage.test.jsx` and `CourseLoadedTabPage.test.jsx`, with new `TabPage.test.tsx` and `LoadedTabPage.test.tsx` beside them; `src/pathways/tab-page/TabPage.tsx` is removed for a new `PathwayTabPage.tsx`, its test renamed along; `CoursewareContainer.tsx`, `TabWithTimer.tsx`, `src/tab-page/index.js`, the three pathway pages and `PathwayPages.test.tsx` follow. By title and file list that is the shape Brian's 2026-12-09 comment describes (generic `TabPage` and `LoadedTabPage`, a `CourseTabPage` above them, the name freed by #2293); whether the line between generic and course falls where entries 6 and 7 put it is not read. The branch still stops at #2159's cd6dbcf710: 001a2dcf19, e7df5ac466 and 5f50fcf6ec (#2159's head) are not ancestors of 17925ae6bb, and `git merge-tree` of the two heads conflicts in `src/pathways/pathways-strip/`: `CoursePathwaysStrip.tsx` and its test by content, `MorePathwaysPopover.tsx` and its test deleted in #2159 and modified here. GitHub: head 17925ae6bb, 78 files, +2461/-245 against `master` (33f4c773e1), mergeable, merge state blocked, review decision review required (rpenido's approval of 2026-11-24 is of the pre-port code), kdmccormick's and Brian's reviews requested, all six checks pass, labels unchanged, eight threads all resolved, no review or inline comment since. Waiting on Brian: the read of 43117ab and 17925ae6bb against entries 6 and 7. Still not started: any pass over the whole diff.

2026-12-12 03:30 UTC, from GitHub and a fetch into the hub (no sync, nothing read; the code worktree is still on `non-course-tab-pages` at fd32225): #2159 landed at 03:28 UTC, Brian's squash merge of its head 840fec5cd7, 065bc3a90c on `master`. This branch carries #2159's commits unsquashed and only up to cd6dbcf710 (840fec5cd7 is not an ancestor of 17925ae6bb), so `git merge-tree origin/master 17925ae6bb` conflicts in thirteen files: the six under `src/pathways/data/`, `src/pathways/pathways-strip/CoursePathwaysStrip.tsx` and its test, `src/style.scss`, `src/widgets/CourseInfoStrip/README.md`, `app.tsx` and `app.test.tsx`, and `src/widgets/README.md`. On `master` the strip is now the generic `src/generic/info-strip/` (`InfoStrip`, `MoreItemsPopover`, `useVisibleItems`) with `InfoStripItem.label` a `ReactNode`, and `MorePathwaysPopover.tsx` and `CoursePathwaysStrip.scss`, which this PR's own range edits for the links, do not exist there. Head 17925ae6bb, unchanged since 2026-12-11 01:52 UTC; GitHub had not recomputed mergeability yet (`UNKNOWN`). Waiting on ChrisChV: the rebase onto `master`. Waiting on Brian: the read of 43117ab and 17925ae6bb against entries 6 and 7, which the rebase will move; the pass over the whole diff is better started after it.

2026-12-14 17:05 UTC, from GitHub only: no push, comment, review or label since. Head 17925ae6bb, unchanged since 2026-12-11 01:52 UTC; GitHub has recomputed mergeability and says conflicting with `master`; check rollup success, review decision review required, kdmccormick's and Brian's reviews requested, eight threads all resolved, ChrisChV's "I made the refactor in" 43117ab of 2026-12-11 00:29 UTC the last comment. Waiting on ChrisChV and on Brian as above.

2026-12-14, later: on Brian's word ("let's look at 2231") the code worktree was synced from his local `non-course-tab-pages` (fd32225, still a local branch in the hub and `patches/non-course-tab-pages-1-view-frame.patch`) to the PR head 17925ae6bb, now on `chris/fal-4398-pathway-tabs`, and Claude read 43117ab and 17925ae6bb against entries 6 and 7 and Brian's 2026-12-09 comment (entry 8); Brian has not read it. The refactor is the shape his comment describes: a generic `TabPage` and `LoadedTabPage`, with `CourseTabPage` and `CourseLoadedTabPage` for the course and `PathwayTabPage` for the pathway on top of them, and a course page renders the same elements as before it. Two things differ from what was written here: the toast is in `CourseTabPage`, not in the generic `TabPage` (entry 6's decision, which was never put on the PR), and `CourseTabPage` sits under `TabWithTimer`, not above it as in the comment's sketch. The PR body still describes the shape before the refactor. Nothing run, `npm ci` has not been run in the code worktree yet, nothing drafted, nothing raised. Still conflicting with `master`; none of the thirteen conflicting files is under `src/tab-page/` or `src/pathways/tab-page/`. Waiting on ChrisChV: the rebase onto `master`. Waiting on Brian: what to raise of entry 8, and entry 4's question, which the refactor being a commit inside this PR leaves open. Still not started: any pass over the whole diff.

2026-12-14 17:26 UTC: Brian started his pass ("starting the pass") with a pending review at 17925ae6bb (6335931003, not submitted; read through GraphQL, the REST comment endpoint answers 404 until it is submitted). One inline comment so far, his own words, on the `<Toast>` in `src/tab-page/CourseTabPage.tsx` lines 52 to 59: entry 8's difference 1, asked as a question. The pass is his; what he has read beyond that hunk is not known here.

2026-12-14 19:01 UTC: a second inline comment in the same pending review, his own words, on `src/tab-page/LoadedTabPage.tsx` line 27 (`{aboveMain}`): the pathway tab bar should follow the pattern the course pages use and not a new slot placed through the new `aboveMain` prop, with a follow-up to decide how the course's "above main" content is handled (entry 10). On the way, reading the body's compare view file by file: the optional `category*` fields are #2159's old lines (entry 9, no comment), and that view carries 27 files of `master`'s from the merge e58cd2c, all identical to `master` at the head but `package-lock.json`, which is identical to 33f4c773e1 (entry 9). The review is still pending with two comments; how far through the files he is is not known here.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-08 | 9b69394f04 | ffcb4bcb98 | effort opened: the PR body, comments, reviews and the eight review threads; the stack position (cd6dbcf710 an ancestor of the head) and the own range's commit list and file stat; CI checks. The diff not read, not run, suite not run | none |
| 2026-12-14 | 33f4c773e1 | 17925ae6bb | Claude's read, Brian has not read it: 43117ab and 17925ae6bb only (e58cd2c..17925ae6bb, 19 files). Whole at the head: `src/tab-page/TabPage.tsx`, `LoadedTabPage.tsx`, `CourseTabPage.tsx`, `CourseLoadedTabPage.tsx`, `TabWithTimer.tsx`, `index.js`, `utils.ts`, `src/pathways/tab-page/PathwayTabPage.tsx` and `messages.ts`; the two commits' hunks in the tests, `CoursewareContainer.tsx`, the three pathway pages and `src/routes.test.tsx`; `src/tab-page/TabPage.tsx`, `LoadedTabPage.tsx` and `src/pathways/tab-page/TabPage.tsx` at e58cd2c for the comparison; the pathway routes in `src/routes.tsx`; the PR body. The rest of the diff not read, not run, suite not run. Then Brian's own pass, in progress from 17:26 UTC, scope his | in progress: Brian's pending review 6335931003, two inline comments so far, https://github.com/openedx/frontend-app-learning/pull/2231#discussion_r4917229187 (entry 8, the toast) and https://github.com/openedx/frontend-app-learning/pull/2231#discussion_r4918568198 (entry 10, `aboveMain` and the pathway tab bar) |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. `src/tab-page/utils.ts`: what moved out of the course `TabPage`, and what uses it

Status: open (Brian's read of the diff, 2026-12-08: the first thing that stood out; what about it is not yet said, nothing drafted)
Rests on: `src/tab-page/utils.ts`, `src/tab-page/TabPage.tsx`, `src/pathways/tab-page/TabPage.tsx`, `src/pages/Pathway*Page.tsx`, `src/pathways/data/api.ts` at ffcb4bcb98; `git diff cd6dbcf710..ffcb4bcb98 -- src/tab-page/`; the three pathway pages and the pathway `TabPage` at the heads of #2232 (36011a7418), #2233 (b62059bb52) and #2268 (926ef71f3f)

The file is `deriveView` and its types, cut out of the course `TabPage` (`src/tab-page/TabPage.tsx`, +6/-54) and pasted into a new sibling file (+57). `deriveView` came to master in d6d9a61, "refactor: convert the dates tab to React Query (#1987)", Brian's commit. Three things change in the move; the rest is verbatim, comments included:

- `CourseStatus` becomes `TabStatus<TMetadata>`, generic over the metadata query's data; the course `TabPage` keeps the name as `export type CourseStatus = TabStatus<CourseHomeMeta>`.
- The access check `!metadataQuery.data?.courseAccess?.hasAccess` becomes `!metadataQuery.data || !hasAccess(metadataQuery.data)`, with `hasAccess` a second parameter defaulting to `() => true`. The course `TabPage` passes `(metadata) => !!metadata.courseAccess?.hasAccess`, which denies in the same three cases as before (no data, no `courseAccess`, `hasAccess` false).
- The view's `isLoading` is renamed `isPending`, in the type, in `deriveView` and at the course `TabPage`'s three reads of it. This is rpenido's 2026-11-16 thread on `src/tab-page/utils.ts` ("consistent with Tanstack"). `TabView` is now exported; nothing imports it.

No test file comes with `utils.ts`. `src/tab-page/TabPage.test.jsx` is not touched by the own range and still covers `deriveView` through the course `TabPage`.

The second caller is `src/pathways/tab-page/TabPage.tsx` line 38, `deriveView(pathwayStatus)` with no `hasAccess`. In this PR all three pathway pages pass `pathwayStatus={{ metadataQuery }}` and nothing else, so here `deriveView` returns what `metadataQuery.isError`, `metadataQuery.isPending` and `getErrorDetail(metadataQuery.error)` say. `isDenied` is destructured and read only by an empty `if (isDenied) { }` holding a TODO comment (lines 40 to 45: the backend will say how denial is determined). The comment says `isDenied` is always `false` for now; by the code it is `true` when the metadata query settles without error and without data, and the page then renders as loaded with an empty title. `getPathway` in `src/pathways/data/api.ts` throws until the backend exists, so the page is in its error state on a real site.

Up the stack the tab-data half gets callers: #2232's achievements page passes `tabDataQuery`, #2233's progress page passes `tabDataQueries: [progressQuery, achievementsQuery]`, #2268's outline page passes `tabDataQuery: itemsQuery`. None of the three later heads changes `src/tab-page/` again, and none passes `hasAccess`.

What the pathway `TabPage` does not share with the course one: it is its own component beside `deriveView`, with its own loading and error render functions (the error one a `div` with an inline `maxWidth: '30em'`), its own `Helmet` title, and no `LoadedTabPage`. Not read further here.

### 2. The pathway `TabPage` is a second frame beside the course one, sharing only `deriveView`: is that a problem?

Status: stale at 17925ae6bb: 43117ab removes `src/pathways/tab-page/TabPage.tsx`, and `PathwayTabPage` renders through the generic `TabPage` and `LoadedTabPage` (entry 8). Before that: open (Brian, 2026-12-08: "that feels like a problem right?"; the mechanism and the solution space are below, nothing picked, nothing drafted)
Rests on: `src/tab-page/TabPage.tsx`, `src/tab-page/LoadedTabPage.tsx`, `src/pages/CourseTabPage.tsx`, `src/pages/messages.ts`, `src/pathways/tab-page/TabPage.tsx`, `src/pathways/pathway-tabs/PathwayTabsNavigation.tsx`, `src/pages/Pathway*Page.tsx`, `src/widgets/LearningHeader/CourseInfo.tsx` and `PathwayInfo.tsx` at ffcb4bcb98; `origin/master` at 817d7a41f1 for where the error block comes from

How a course tab is put together on `master` since the frontend-base conversion (#2267), in three layers. The page, `src/pages/CourseTabPage.tsx`, does the route's jobs: the document title, from the translatable messages `learning.courseTab.page.title` (`{tabTitle} | {courseTitle} | {siteName}`) and `learning.course.page.title` in `src/pages/messages.ts`, and the redirect of a learner denied access. The frame, `src/tab-page/TabPage.tsx`, takes the queries, calls `deriveView`, and renders the toast, `aboveContent`, the loading state (`PageLoading`), the error block and `LoadedTabPage`. `LoadedTabPage` is the loaded course frame: it takes a required `courseId`, reads `useCourseHomeMeta` and throws without it, and renders the streak modal, the two `AlertList` topics, the tours and the `Container` that is the `main` landmark.

The pathway side in this PR has one component for all of it. `src/pages/Pathway*Page.tsx` render `src/pathways/tab-page/TabPage.tsx` directly, and that component sets the title, derives the view, renders loading and error, renders the tabs navigation and the `main` container.

Not using `LoadedTabPage` is not the problem: nothing in it but the `Container` line applies to a pathway, and it cannot render without course metadata.

What is copied from the course `TabPage`: `shouldRenderContent`, `renderLoading`, `renderError` and the pending/content/error return, about twenty lines. `renderError` is verbatim, the `div` with `className="text-center py-5 mx-auto"` and the inline `style={{ maxWidth: '30em' }}` included (pre-existing on `master`, `src/tab-page/TabPage.tsx` line 130 there; new here as a second copy). So `utils.ts` shares the decision and each frame renders the result itself. `PathwayInfo.tsx` likewise copies `CourseInfo.tsx`'s `style={{ minWidth: 0, lineHeight: 1 }}` and the `course-title` class.

Where the pathway frame differs from the course pattern, beyond the copy:

- The document title is a template literal in the frame, `${activeTabTitle} | ${title} | ${siteName}`, not a message; the course title is a translatable message set in the page layer.
- There is no page layer: the three `src/pages/Pathway*Page.tsx` files are the frame's callers and hold the queries, with `useParams` for the id. Denied access is a TODO in the frame.
- The tabs navigation renders in the page body (`PathwayTabsNavigation`, a `nav` with `nav nav-tabs` and the new slot). Where the course tabs render in the port, and whether a pathway has a counterpart in the shell, is not read here; #2159's entries 10, 11 and 14 are the neighbouring question.
- No toast. Nothing under `src/pathways` or the pathway pages calls `useToast` at this head, so nothing is lost today.

Weight, as Claude reads it: a bigger conversation (a pattern that outlives the PR: two components both named `TabPage` that will drift), not a dealbreaker on its own. The title not being a message is the one concrete defect in it.

Solution space, two independent axes:

- Rendering of the derived view. (a) Share it: a status frame in `src/tab-page/` that takes the queries, `hasAccess` and the two messages and renders loading, error or its children; the course `TabPage` keeps the toast, `aboveContent`, `showWhenDenied` and `LoadedTabPage`, the pathway one keeps its tabs and container, and `deriveView` goes back to being private to that file. (b) Leave two frames and accept the copy.
- The title. (a) A translatable message, as `src/pages/messages.ts` has for courses, set where it is today. (b) The same, set in a page-layer component in `src/pages/` as `CourseTabPage` does, which is also where a denied redirect would go once the backend says what denial is.

### 3. The view's `isLoading` becomes `isPending` in the course `TabPage`: was that name ever decided?

Status: open (Brian's note, 2026-12-08; he remembers loading versus pending coming up in the React Query conversion, not a decision for these lines; nothing raised)
Rests on: `git diff cd6dbcf710..ffcb4bcb98 -- src/tab-page/TabPage.tsx`; `git log -S'isLoading'` and `-S'isPending'` over `src/tab-page/TabPage.tsx` on `upstream/master` at 82587a0b in Brian's full clone, and `git show d6d9a619`; bairf `project-archive/learning-react-query` (every file mentioning `isLoading` or `isPending`) and `project/learning-frontend-base` (no file mentions either)

No decision on these lines is recorded in either effort. What the history says:

- `TabView.isLoading` was written in d6d9a619 (#1987, the dates tab, the first tab converted). `deriveView` then had two inputs: a legacy status string, `LOADING` → `isLoading: true`, and the queries, `metadataQuery.isPending` or `tabDataQuery.isPending` → `isLoading: true`. So `isLoading` was the view's word for "render `renderLoading()`" (`PageLoading`, `messages.loading`), the output, and `isPending` the query flag it was derived from, the input. The string branch went in c9ea93c8 (#2074); nothing renamed the field. The frontend-base conversion (#2267) left the lines as they were: `isLoading` is still there at cd6dbcf710.
- What the React Query effort did decide about loading versus pending is which TanStack flag a reader gates on, never the view's field name: `!isPending` for "has it settled" (`decisions-1975.md` entry 2), `isPending || isFetching` and `isFetching` where a refetch has to show, after a first cut on the query's `isLoading` proved wrong (`decisions-175.md` 3.10 and the access-token entry), and for `TabPage` itself, "treats the tab as loading while any is pending" and "a refetch never returns a loaded page to the spinner, since `isPending` is true only until a query first has data" (`decisions-2138.md` entry 6). That last one uses both words the way the code did: pending for the query, loading for the tab.

The rename here: rpenido's 2026-11-16 thread on `src/tab-page/utils.ts`, "Do you think we can change this to make it consistent with Tanstack?", with `isPending: boolean;` as the suggestion; ChrisChV took it. It touches the `TabView` type, the three `isLoading` writes in `deriveView`, and the course `TabPage`'s destructure and two reads. No behaviour changes and `src/tab-page/TabPage.test.jsx` is untouched.

Either name is also a TanStack query flag the view's field is not. The view's value is "the metadata query is pending or any tab-data query is pending"; TanStack's `isPending` is one query having no data yet, and its `isLoading` is pending and fetching. The rename makes the output share its input's name.

Pre-existing or from this change: the field is pre-existing (Brian's, #1987); the rename is this PR's, five lines in `src/tab-page/TabPage.tsx` plus the moved code, asked for by a reviewer, in a feature PR whose body lists the move but not the rename.

### 4. Is this a feature PR that needs a "support non-course pages" PR under it?

Status: posted https://github.com/openedx/frontend-app-learning/pull/2231#issuecomment-7557126566 (Brian's own PR comment, 2026-12-09, edited by him at 18:23 UTC with the `CoursePageWrapper` outcome, see entry 6; no reply on the PR from ChrisChV or anyone as of 2026-12-10 16:46 UTC; the rename is openedx/frontend-app-learning#2293, opened 2026-12-10 19:45 UTC). Before that: open (Brian's framing, 2026-12-08, while taking notes: the PR is titled "feat: Pathway pages with tabs navigation" and feels like it needs a "feat: support non-course tabs/pages" prerequisite; nothing raised, nothing drafted)
Rests on: `src/routes.tsx`, `src/Main.tsx`, `src/constants.ts`, `src/pages/OutlinePage.tsx`, `src/pages/CourseTabPage.tsx`, `src/widgets/README.md`, `src/widgets/LearningHeader/app.tsx`, `src/widgets/CourseInfoStrip/app.tsx` at ffcb4bcb98, and entries 1 and 2

How a course page is built on `master`, every step keyed to a course:

- Route: `course/:courseId` (`org.openedx.frontend.route.learning.course`, role `learningCourseRole`), its element `<DecodePageRoute><Outlet /></DecodePageRoute>`, with one child route per tab, each with its own role.
- Page: `src/pages/<Tab>Page.tsx` renders `CourseTabPage` (document title and denied redirect, both from `useCourseHomeMeta`) around that tab's slot (`OutlineTabSlot` and its siblings).
- Tab: each tab is a widget in its own slot (`src/widgets/OutlineTab` and siblings), exported so another app can show it; the widget renders the frame, `src/tab-page/TabPage.tsx`, and through it `LoadedTabPage`, which throws without course metadata.
- Header: `CourseInfo` in the shell's `header.primaryLinks.v1`, on `learningCourseRole`; the course tabs are the shell's course bar, not Learning's page (how Learning feeds it is not read here).

What this PR does for a pathway, piece by piece:

- Route: `pathway/:pathwayId` with a new `pathwayRole`, a sibling of the course routes under the same `PathFixesProvider` route, three lazy children; no element on the parent, so no `DecodePageRoute`. rpenido's 2026-11-16 analytics point was about exactly that wrapper in the legacy `src/index.jsx`; what sends page events in the frontend-base app, and whether these routes get them, is not checked.
- Page and tab: `src/pages/Pathway*Page.tsx` call the pathway `TabPage` directly, with the tab's content as inline children. No page-layer component, no per-tab slot, no tab widget.
- Frame: the pathway `TabPage`, a copy of the course frame's rendering around the shared `deriveView` (entry 2).
- Header: `PathwayInfo`, a copy of `CourseInfo`, in the same shell slot on `pathwayRole`.
- Tabs: `PathwayTabsNavigation` in the page body with the new `pathway_tab_links` slot.

So the PR does not put pathways into the course structure; it builds a second, thinner structure beside it and takes one function across. The only "support non-course pages" work in it is the first bullet of its body: `deriveView` and its type moved to `src/tab-page/utils.ts` and made generic, with the `isLoading` rename riding along (entries 1, 3). Everything else that a course page and a pathway page have in common is decided implicitly, by copying or by leaving it out.

What a prerequisite PR would be the place to decide, from what is read so far: which part of `src/tab-page/TabPage.tsx` is course-agnostic (the pending, error and content rendering, the `main` container) and which is the course's (`LoadedTabPage`, the denied rule, the toast); whether a non-course page gets a page layer like `CourseTabPage` for its title; and what a non-course route has to carry (`DecodePageRoute` or its equivalent). Not part of it: the pathway tabs, the header widget, the pages themselves.

Not weighed yet: who writes it and what it does to a five-PR stack whose authors have said the budget is tight (#2159's entry 19 thread).

### 5. What a pathway page needs from a page that is not a course page, and a first prerequisite commit

Status: open (Brian, 2026-12-08: branch off #2159 and pull the "support non-course tabs/pages" logic into it, to review the commit together; and his correction that the PR conflates "non-course" with "pathways", so the split is by what a pathway page needs of a non-course page, not by which files are named for pathways). One commit made locally, not pushed, not type-checked, not run; Brian has not read it.
Rests on: entries 1, 2 and 4; `src/decode-page-route/index.jsx`, `src/provides.ts`, `src/widgets/LearningHeader/CourseInfo.tsx`, `src/routes.tsx` at ffcb4bcb98; `src/tab-page/TabPage.tsx` at cd6dbcf710

The needs, read off the pathway code in this PR and the three above it, each with where `master` ties it to a course and what the PR did:

1. The view's rendering: queries in, then the loading state, the error block (details or a fallback message), or the content, with the page's own two messages, one or several tab-data queries, and no access rule required. On `master` it is inside the course `TabPage`, with the toast, `aboveContent`, the denied rule and `LoadedTabPage`. The PR shares `deriveView` and copies the rendering.
2. The loaded layout: the full-height column and the `Container` that is the `main` landmark, with room above `main` for navigation. On `master` it is inside `LoadedTabPage`, between the streak modal and the alerts. The PR writes it again in the pathway `TabPage`.
3. The document title, "tab | thing | site". On `master` it is `CourseTabPage`, from `useCourseHomeMeta` and the course's tabs, through messages. The PR builds it as a template literal in the frame.
4. The route's wrapper. `course/:courseId` has `<DecodePageRoute>`, which decodes the path and renders frontend-base's `PageWrap`; the two unsubscribe routes use `PageWrap` directly. `pathway/:pathwayId` has neither. Nothing generic is missing: this one is a fix in the pathway PR (rpenido's 2026-11-16 point, added in 1516856d57 on the legacy app and not carried through the port). What `PageWrap` does is not read; frontend-base is not installed in this worktree.
5. The header's two-line title block. `CourseInfo` and `PathwayInfo` have the same markup and inline style, each reading its own query.
6. The denied state. Unknown until the backend says what denial is; nothing to build.
7. The tabs. The course tabs are the shell's course bar, which Learning switches on for `learningCourseRole` through `providesCourseBarRolesId` in `src/provides.ts`. A pathway has no such bar, so its tabs are its own; pathway work, not generic.

The commit: branch `non-course-tab-pages` off cd6dbcf710 in this review's code worktree (the hub clone, push disabled), fd32225, `refactor: split the tab view's rendering from the course tab page`, three files, +112/-79. It is need 1 only, with no pathway code:

- `src/tab-page/utils.ts`: as the PR has it (`TabStatus<TMetadata>`, `TabView`, `deriveView` with the `hasAccess` parameter), but with `isLoading` kept; the rename (entry 3) is not part of supporting a non-course page.
- `src/tab-page/TabViewFrame.tsx`, new: takes the derived `view`, `loadingMessage` and `failureMessage`, and renders `PageLoading`, the error block (moved verbatim, inline `maxWidth` included) or its children.
- `src/tab-page/TabPage.tsx`: derives the view with the course's access rule, returns `null` for a denied learner as before, and renders the toast, `aboveContent` and `LoadedTabPage` as `TabViewFrame`'s children. The three states never overlap, so each state renders the same elements as before; the order of the loading state among its siblings is the one thing that moved.

Choices made in it, all open: the names `TabViewFrame` and `utils.ts` (the second is the PR's); the frame taking the derived view rather than the queries, so the course `TabPage` can still return `null` on denial before rendering anything; the messages passed as formatted strings. No test, doc or README edits; `src/tab-page/TabPage.test.jsx` should cover it unchanged, not run.

Not in it: needs 2, 3 and 5, each a separate candidate commit.

The code worktree is now on `non-course-tab-pages`, not `pr-2231`; `git checkout pr-2231` returns it to the PR head.

fd32225 is saved as `patches/non-course-tab-pages-1-view-frame.patch` in this worktree (`git format-patch -1`, applies on cd6dbcf710); the local branch is left as it is.

### 6. fd32225 leaves the course in `TabPage`: where the line between generic and course falls

Status: open; what 43117ab does with each of the three choices is entry 8. The naming question (choice 2) is answered: it was asked of arbrandes in https://github.com/openedx/frontend-app-learning/pull/2231#issuecomment-7557126566, and Brian's 2026-12-09 18:23 UTC edit of that comment says "Discussed with @arbrandes and `CoursePageWrapper` can be the new name for `CourseTabPage`. I can PR that rename."; the rename PR is openedx/frontend-app-learning#2293, opened by Brian 2026-12-10 19:45 UTC, not merged. The rest is as it was (Brian, 2026-12-08, after reading fd32225: it makes more sense, but "the split feels a little odd to me, tabpage still has course status in it but it will be used for non course stuff"; save the commit, then think through cleaner ways. The solution space is below; nothing picked, nothing built)
Rests on: fd32225 (`src/tab-page/TabPage.tsx`, `TabViewFrame.tsx`, `utils.ts`); `src/tab-page/LoadedTabPage.tsx`, `TabWithTimer.tsx`, `index.js`, `messages.ts`, `src/generic/ToastContext.tsx`, `LearningWidgetProviders.tsx` and `TabWidgetSuspense.tsx` at cd6dbcf710; a grep of `src` at cd6dbcf710 for `<TabPage`, `<TabWithTimer`, `CourseStatus` and imports of `tab-page`; the pathway `TabPage` and `PathwayOutlinePage` at 926ef71f3f (#2268)

In fd32225 a non-course page would not call `TabPage`: it would call `deriveView` and render through `TabViewFrame`. `TabPage` stays the course frame. What reads as odd is that the names say the reverse: the plainly named component in the plainly named directory is the course one, and the generic piece got an invented name.

The commit cut today's `TabPage` at one place, the loading and error rendering. What stayed in `TabPage.tsx`, job by job:

- Tied to a course: the `CourseHomeMeta` type argument (`CourseStatus`), the access rule (`metadata.courseAccess?.hasAccess`), and `courseId` handed to `LoadedTabPage`. The two messages' wording too ("Loading course page…", "There was an error loading this course.").
- Not tied to a course: rendering nothing for a denied learner unless `showWhenDenied`, the toast, `aboveContent`.

So after fd32225 `TabPage` is still mostly generic machinery, with three course facts in it.

Callers of the course frame at cd6dbcf710: `CoursewareContainer.tsx` calls `TabPage`; `DatesTab.jsx`, `LiveTab.jsx`, `OutlineTab.jsx`, `ProgressTab.jsx` and `CourseExit.jsx` call `TabWithTimer`, which wraps `TabPage`. `TabWidgetSuspense.tsx`, `ProgressTab.jsx` and `CourseAccessErrorPage.jsx` import `tab-page/messages`.

The toast: `src/generic/ToastContext.tsx` holds a message and an optional action, no course data. Its only writers at cd6dbcf710 are two course mutations in `src/course-home/data/apiHooks.ts` (`useResetDeadlines`, `usePostEvent`), and `TabPage` is its only reader. So it is used only by course pages, not tied to course data. `useToast` throws without a `ToastProvider`. Each course tab root mounts one through `LearningWidgetProviders`; no pathway file at 926ef71f3f mounts it or calls `useToast`. Leaving it out of the generic piece (the recommendation below) is about that provider requirement, nothing else (Brian asked which it was, 2026-12-09).

Solution space, three independent choices:

1. What the generic piece owns. (a) The loading and error rendering only (fd32225). (b) Everything in `TabPage` but the three course facts: deriving the view with the caller's access rule, the denied rule with `showWhenDenied`, `aboveContent`, the loading and error rendering with the caller's messages, and the toast or not (with the toast, a non-course page has to mount `LearningWidgetProviders` as each tab root does).
2. Which piece is called `TabPage`. (a) The course frame keeps the name (fd32225): no caller changes, the generic piece needs a new name, and the name collides with the stack's `src/pathways/tab-page/TabPage.tsx`. (b) The generic piece takes the name and the course frame gets a new one (not `CourseTabPage`, which is the page layer in `src/pages/`): `TabWithTimer.tsx`, `CoursewareContainer.tsx`, `index.js` and `TabPage.test.jsx` follow; the five `TabWithTimer` callers do not change.
3. Whether the generic piece also owns the loaded layout (need 2 of entry 5): the full-height column and the `Container` that is `main`, with a place above `main` that the course fills with its `outline` `AlertList` and a pathway with its tabs. Today that markup is inside `LoadedTabPage`, between course-only things. Can be decided after 1 and 2.

Decided (Brian, 2026-12-09): the toast is in the generic piece, "so it doesn't end up reimplemented and we have consistency in toasts". That settles choice 1 as (b) with the toast. Choices 2 and 3 are open.

What follows from it, read at cd6dbcf710 and 926ef71f3f:

- The generic piece calls `useToast`, so a `ToastProvider` has to be above it on every page that renders it. The generic piece cannot mount the provider itself: the writers (`useResetDeadlines`, `usePostEvent`) are called in the tab component, above the frame.
- `src/Main.tsx` states the rule already ("each tab root mounts its own (LearningWidgetProviders) and the other pages mount what they use"), and `src/pages/CourseExitPage.tsx` mounts `LearningWidgetProviders` at the page layer. A pathway page mounting a provider follows that rule; it is a change in the pathway PR, like need 4 of entry 5.
- `LearningWidgetProviders` also carries `CurrentAppProvider`, the user messages, the tours and `style.scss`. `Main` already gives every route `CurrentAppProvider` and the stylesheet, and no pathway file at 926ef71f3f uses app config hooks, user messages or tours. So a pathway page needs only the `ToastProvider` out of it; whether it mounts that alone or all of `LearningWidgetProviders` is not picked.

Where `src/pages/CourseTabPage.tsx` comes from (Brian asked, 2026-12-09): `git log origin/master -- src/pages/CourseTabPage.tsx` at 817d7a41f1 shows one commit, ea02141, the squash of openedx/frontend-app-learning#2267 ("feat!: convert Learning to a frontend-base app", arbrandes, a one-commit PR, authored 2026-11-25, merged 2026-12-01). The file is not on `upstream/master` at 82587a0b (2026-11-22) in Brian's full clone, and no file on bairf `project/learning-frontend-base` names it. So the name is eight days old on `master`; when inside the conversion work it was written is not recoverable from the PR.

It was not on upstream's `frontend-base` branch (Brian's check, 2026-12-09; the branch is deleted on GitHub now, `git ls-remote --heads upstream` shows only `legacy-mfe` beside it). Twelve PRs went into that branch, all Brian's, the last three (#2260, #2261, #2262) merged 2026-11-24; #2262's merge commit ab48965acc is the last PR-merged commit. Its whole tree through the GitHub trees API (1246 entries, not truncated) has no path containing `pages/` or `CourseTabPage`, none of the three PRs' file lists has one, and the full clone's `upstream/frontend-base` at 80b84f51 (#2252, 2026-11-18) has no file naming `CourseTabPage` anywhere (the package was under `frontend-base/` on that branch, so the search was over the whole tree). #2267 was opened 2026-11-25, a day after #2262, as one commit authored by arbrandes with Brian as co-author; its body credits the `frontend-base` branch for "everything that was already there". So `src/pages/` and `CourseTabPage` were written for #2267, after Brian's branch work. Not visible: anything pushed to the branch outside a PR after ab48965acc.

How a course tab rendered on the `frontend-base` branch at ab48965acc (Brian asked, 2026-12-09; he assumes nothing landed on the branch after #2262; read from a depth-1 fetch of that commit, package under `frontend-base/src/`):

- One layer, no page components. `routes.tsx`: `learning` (lazy `Main`) → the path-fixes layout route → `course/:courseId` (`learningCourseRole`, `<DecodePageRoute><Outlet /></DecodePageRoute>`) → child routes whose lazy `Component` is the tab itself: `home` is `./course-home/outline-tab`, `dates` is `./course-home/dates-tab`, `progress` is `ProgressTab`, the courseware routes are `./courseware`. Discussion, live, course-end, access-denied, redirect and the two unsubscribe routes were still `StubPage`.
- No `src/pages/`; `src/widgets/` and `src/slots/` held only a README each. A tab was a route's component, not a widget in a slot.
- `Main` mounted `UserMessagesProvider` and `ToastProvider` once, for every route; `TabPage` mounted `TourProvider`. There was no `LearningWidgetProviders`.
- `tab-page/TabPage.tsx` did everything the frame and the page do on `master`: a private, course-typed `deriveView`; the denied redirect (`getAccessDeniedRedirectUrl`, `<Navigate>`); the toast; the outline's screen-reader tour button, chosen by `activeTabSlug === 'outline'`; loading; the error block; `LoadedTabPage`. Props: `activeTabSlug`, `courseId`, `courseStatus`, `unitId`.
- `tab-page/LoadedTabPage.tsx` set the document title with the template literal `${activeTabTitle ? `${activeTabTitle} | ` : ''}${title} | ${getSiteConfig().siteName}` (the same expression the pathway `TabPage` has), and rendered `ProductTours`, `InstructorToolbar`, the streak modal, the enrollment and logistration alerts and the `main` container, with `activeTabSlug === 'courseware'` picking `div` over `main`.

What #2267 did to that, from `master` as read in entries 2, 4 and 5: the routes' components became `src/pages/*Page.tsx`; the title and the denied redirect moved out of the frame into `CourseTabPage`; each tab became a widget in a slot of its own; the providers moved from `Main` to `LearningWidgetProviders` at each tab root; and the frame stopped knowing which tab it holds (`aboveContent`, `showWhenDenied`, `FrameContentProps` in place of `activeTabSlug` and `unitId`).

Claude's recommendation before that decision, superseded on the toast: 1(b) without the toast, and 2(b). The rendered tree is the same as fd32225's (course wrapper, generic frame, `LoadedTabPage`), but each file's name matches what is in it, and no third component is added: the count is today's plus the course wrapper.

### 7. The target render trees for a course page and a pathway page, node by node

Status: posted https://github.com/openedx/frontend-app-learning/pull/2231#issuecomment-7557126566 (the outline tree and the node table, in Brian's own PR comment, 2026-12-09); the proposed trees below were not posted (Brian, 2026-12-09: think through how the tree should look for both a course page and a pathway page; for each part of the outline page's tree, note whether it is course-specific and whether it makes sense to make generic. Claude's notes and proposed trees below; Brian has not answered them)
Rests on: entries 5 and 6; on `origin/master` at 817d7a41f1: `src/routes.tsx`, `src/Main.tsx`, `src/pages/*.tsx` (all seven, and every use of `CourseTabPage` by grep), `src/slots/OutlineTabSlot/index.tsx`, `src/widgets/OutlineTab/app.tsx`, `src/course-home/outline-tab/OutlineTab.jsx`, `src/generic/path-fixes/PathFixesProvider.jsx`, `src/decode-page-route/index.jsx`, `src/tab-page/*`; `src/routes.tsx`, `src/constants.ts` and `src/widgets/LearningHeader/app.tsx` at ffcb4bcb98

Who uses `CourseTabPage` on `master`: `OutlinePage`, `DatesPage`, `ProgressPage`, `LivePage`, `CoursewarePage` (passes its own `title`) and `CourseExitPage` (not a tab: borrows the `courseware` slug and mounts `LearningWidgetProviders` itself). `AccessDeniedPage` does not. The two unsubscribe routes are the non-course pages `master` has: each is its component in `PageWrap`, with no page component, no `TabPage` and no title of its own.

The outline page's tree, outermost first:

| Node | Course-specific? | Make generic? |
|---|---|---|
| `Main` | no: the layout of the `learning` route, and every route in the app is its child, the two unsubscribe routes included | nothing to do; a non-course page added under `learning` renders inside it |
| path-fixes layout route | no: it turns spaces into `+` in any path, and the unsubscribe and redirect routes are its children too | nothing to do |
| `course/:courseId` route | the route is (its path, and `learningCourseRole`, which turns on the shell's course bar and `CourseInfo`). Its element is not: `DecodePageRoute` decodes any path and renders frontend-base's `PageWrap`, which the unsubscribe routes use directly | nothing to do; a non-course route can use `DecodePageRoute` or `PageWrap` as they are |
| `OutlinePage` | yes: reads `courseId`, picks the tab's slot | no; one small page per route is the pattern |
| `CourseTabPage` | yes, both jobs: the title comes from course metadata and the course's tabs, the redirect from the course access rule | weak case: only the last step of the title could be shared (a `Helmet` and a "tab, thing, site" message) |
| `OutlineTabSlot` | yes: one slot per course tab, passing `courseId` | no; a slot belongs to the tab it holds |
| `OutlineTab` widget (lazy load, `TabWidgetSuspense`) | the widget is; `TabWidgetSuspense` is not, but for its message ("Loading course page…") | no; `TabWidgetSuspense` is usable as it is by any widget that accepts the wording |
| `OutlineTab` root | `LearningWidgetProviders` no (app config, user messages, toast, tours, stylesheet); `CourseParamsProvider` yes | nothing to do; the providers have nothing of a course in them |
| `OutlineTabFrame` | the tab's own | no |
| `TabWithTimer` | yes: the exam timer, by `courseId` | no |
| `TabPage` | mixed: three course facts in generic machinery (entry 6) | yes, decided in entry 6 |
| `LoadedTabPage` | mixed. Course: requires course metadata, the streak modal, the masquerade banners, hiding tours during the streak. Not course: the full-height column, the region above `main`, the `Container` as `main` (or `div` with `ownsMainLandmark`) | the layout part, yes (choice 3 of entry 6, still open) |
| the tab's content | the tab's own | no |
| outside the tree: header `CourseInfo`, the shell's course bar | yes | the header's two-line block could be shared (need 5 of entry 5); the bar is the shell's and course-only |

The table is about `master` only (Brian's correction, 2026-12-09: pathway pages do not exist there, so no cell refers to them). What the pathway PR does at each node is in the proposed pathway tree below and in entry 5.

So two nodes need work to be shared, `TabPage` and the layout inside `LoadedTabPage`; the rest is already generic or properly the course's.

Proposed course tree (outline), changed nodes marked:

```
Main → path-fixes → course/:courseId (DecodePageRoute)
└─ OutlinePage → CourseTabPage → OutlineTabSlot → OutlineTab widget → root (LearningWidgetProviders)
   └─ OutlineTabFrame → TabWithTimer
      └─ course frame (new name)    the access rule, the course's two messages
         └─ TabPage (generic)       loading / error / denied, toast, aboveContent
            └─ LoadedTabPage        tours, masquerade banners, streak modal
               └─ layout (generic, if choice 3)   column, region above main, main container
                  └─ OutlineTabContent
```

Proposed pathway tree (outline):

```
Main → path-fixes → pathway/:pathwayId (DecodePageRoute: PR fix)
└─ PathwayOutlinePage               reads pathwayId, runs the queries, mounts the toast provider
   └─ pathway frame                 the title as a message, the pathway's two messages, its tabs
      └─ TabPage (generic)          loading / error / denied, toast
         └─ layout (generic, if choice 3)   above main: PathwayTabsNavigation
            └─ PathwayOutline
```

The pathway has one wrapper where the course has two (`CourseTabPage` and the course frame) because the course's two sit on either side of the slot; with no slot, the title and the frame can stay in one pathway component, as they are in the PR. If pathway tabs became widgets in slots, it would split the same way.

A prerequisite PR on this reading holds the generic `TabPage` and, if choice 3 is taken, the generic layout. Everything else is in place on `master` or is pathway work.

What Brian posted (2026-12-09 15:57 UTC, https://github.com/openedx/frontend-app-learning/pull/2231#issuecomment-7557126566), against the choices of entry 6:

- Choice 2: the generic piece keeps the name `TabPage`. His sketch adds a course component above `TabWithTimer`, labelled "`CourseTabPage` (naming conflict)", with a `PathwayTabPage` as its sibling for pathways, both using `TabPage`.
- Choice 3: "`TabPage` and `LoadedTabPage` should become generic (drop course-specific logic)". That is the layout going generic under the name `LoadedTabPage`, with the streak modal, the masquerade banners and the tours moving to the course component; the proposed course tree above kept `LoadedTabPage` as the course's and added a generic layout under it.
- Where the course component sits: above `TabWithTimer` in his sketch, between `TabWithTimer` and `TabPage` in the proposed tree above. Not settled; `CoursewareContainer.tsx` calls `TabPage` without `TabWithTimer`, so whichever is picked has to serve both call paths.
- The open question he asked arbrandes: where the name `CourseTabPage` came from, to find names that work for course and non-course pages without the conflict.

### 8. Does 43117ab draw the line between generic and course where entries 6 and 7 and Brian's comment put it?

Status: the toast (difference 1) pending https://github.com/openedx/frontend-app-learning/pull/2231#discussion_r4917229187 (Brian's own words, 2026-12-14 17:26 UTC, in his pending review 6335931003, on `src/tab-page/CourseTabPage.tsx` lines 52 to 59: "I wouldn't think of the `Toast` here as course-specific. Would moving it to the generic tab page be a problem?"; not submitted, so not yet visible to the author). The rest: open (Claude's read, 2026-12-14, on Brian's word "let's look at 2231"; nothing drafted, nothing else raised)
Rests on: `src/tab-page/TabPage.tsx`, `LoadedTabPage.tsx`, `CourseTabPage.tsx`, `CourseLoadedTabPage.tsx`, `TabWithTimer.tsx`, `index.js`, `utils.ts`, their tests, `src/pathways/tab-page/PathwayTabPage.tsx`, `src/courseware/CoursewareContainer.tsx`, `src/pages/Pathway*Page.tsx`, `src/routes.tsx` and `src/routes.test.tsx` at 17925ae6bb; `src/tab-page/TabPage.tsx`, `LoadedTabPage.tsx` and `src/pathways/tab-page/TabPage.tsx` at e58cd2c; the PR body as of 2026-12-11 02:07 UTC; entries 5, 6 and 7

The render trees at 17925ae6bb, from the frame down:

```
course (outline)                                   pathway (outline)
TabWithTimer                                       PathwayOutlinePage      reads pathwayId, usePathway
└─ CourseTabPage        access rule, the           └─ PathwayTabPage       the pathway's two messages, the tabs,
   │                    course's two messages,        │                    the title (Helmet), no access rule
   │                    the toast, courseId guard     └─ TabPage           generic
   └─ TabPage           generic: loading / error         └─ LoadedTabPage  generic; aboveMain: PathwayTabsNavigation
      │                 / denied, aboveContent              └─ content
      └─ CourseLoadedTabPage   metadata required, tours,
         │                     masquerade banners, streak
         │                     modal; aboveMain: the
         │                     `outline` AlertList
         └─ LoadedTabPage      generic: column, aboveMain,
            │                  Container as main or div
            └─ content
```

What matches Brian's 2026-12-09 comment ("`TabPage` and `LoadedTabPage` should become generic (drop course-specific logic)", a `TabPage` "used by a new `PathwayTabPage` component and `CourseTabPage` component"):

- `TabPage.tsx` imports `PageLoading` and `./utils` and nothing of a course. Props: `status`, `hasAccess?`, `showWhenDenied?`, `loadingMessage`, `failureMessage`, `aboveContent?`, `children`. That is choice 1(b) of entry 6 but for the toast.
- `LoadedTabPage.tsx` is the layout only (`aboveMain?`, `ownsMainLandmark?`, `mainClassName?`, `children`): choice 3 as the comment has it, the name `LoadedTabPage` going to the generic layout and the course's things to a new `CourseLoadedTabPage`.
- The course frame is `CourseTabPage`, the name #2293 freed (`src/pages/CoursePageWrapper.tsx` is on the branch through the merge e58cd2c): choice 2(b). `src/tab-page/index.js` now exports `CourseTabPage` and `TabWithTimer`; `CoursewareContainer.tsx` and `TabWithTimer.tsx` follow, the five `TabWithTimer` callers do not change.
- `src/pathways/tab-page/TabPage.tsx` is gone; `PathwayTabPage.tsx` keeps what is the pathway's and takes the rest from the two generic components. Entry 2's second frame is over.

A course page renders the same elements, in the same order, under the same conditions as at e58cd2c (compared by reading both versions, not run): `CourseTabPage` hands the `<Toast>` and the caller's `aboveContent` to `TabPage` as one `aboveContent`, rendered under the same `!isPending && !isError`; the denied `null`, the loading and the error block are the moved lines; `CourseLoadedTabPage` passes the `outline` `AlertList` as `aboveMain` and `mt-3` as `mainClassName`, which gives the `Container` the same class string. Tests: the two course test files are renames with every case kept (`CourseTabPage.test.jsx`, `CourseLoadedTabPage.test.jsx`; only the component name, the mock target and the thrown message change), plus new `TabPage.test.tsx` (six cases) and `LoadedTabPage.test.tsx` (two). 17925ae6bb adds three route cases (each pathway path renders its page, the pages mocked) and drops `children = null` from `LoadedTabPage`.

What differs from what is written here:

1. The toast. `useToast` and the `<Toast>` are in `CourseTabPage.tsx` (lines 39 and 52 to 59); the generic `TabPage` has none and `PathwayTabPage` shows none. Entry 6's decision (Brian, 2026-12-09) is the toast in the generic piece, "so it doesn't end up reimplemented and we have consistency in toasts". That decision was never put on the PR: the comment's tree has "toast" on `master`'s `TabPage` line and its table counts the toast among what is "otherwise not about courses", but no sentence asks for it in the generic component. From this change. The size of doing it: the `useToast` call, the `<Toast>` element and the close label move from `CourseTabPage` to `TabPage` (about fifteen lines), `TabPage.test.tsx` gains a provider or the mock `CourseTabPage.test.jsx` has, and each pathway page needs a `ToastProvider` above the frame, since `useToast` throws without one and no file under `src/pathways/` or `src/pages/Pathway*` mounts `ToastProvider` or `LearningWidgetProviders` at 17925ae6bb (entry 6, "What follows from it"). No pathway code in this PR writes a toast.
2. Where the course component sits. `TabWithTimer` wraps `CourseTabPage`; the comment's sketch has "`CourseTabPage` (naming conflict)" above `TabWithTimer`. Entry 7 recorded this as not settled, with the constraint that `CoursewareContainer.tsx` calls the frame without `TabWithTimer`; the refactor's placement is the one that serves both call paths with no new component.
3. A pathway whose metadata query succeeds with no data. `PathwayTabPage` passes no `hasAccess`, so `deriveView` denies only on missing data; the old pathway frame ignored `isDenied` and rendered the page with an empty title, the generic `TabPage` renders nothing. Not reachable while `usePathway` resolves with data.

Not changed by the two commits, still as the earlier entries have them:

- The PR body describes the shape before the refactor: "Adds the pathway `TabPage`", and `deriveView` and the status type as the one thing made generic. It does not mention the generic `TabPage` and `LoadedTabPage`, `CourseTabPage`, `CourseLoadedTabPage`, or the `src/tab-page/index.js` export changing from `TabPage` to `CourseTabPage`.
- Entry 4's question. The refactor is one commit on top of the feature commits and a merge of `master`, inside this PR: the feature commits add `src/pathways/tab-page/TabPage.tsx` and 43117ab removes it. #2159 landed as a squash; if this PR does, the refactor lands under the subject "feat: Pathway pages with tabs navigation". Brian's comment says he "would have titled" the refactor "refactor: support non-course pages"; it does not ask for a separate PR.
- `pathway/:pathwayId` has no `DecodePageRoute` or `PageWrap` (need 4 of entry 5).
- The pathway title is a template literal in a `Helmet` inside `TabPage`'s children (`PathwayTabPage.tsx` line 46), so it is set only once loaded (need 3 of entry 5).
- `isPending` (entry 3).
- `src/tab-page/` holds the generic and the course files side by side, the pathway wrapper is in `src/pathways/tab-page/` and reaches `TabPage`, `LoadedTabPage` and `utils` by file path; `src/tab-page/messages.ts` is the course's wording.

None of the thirteen files that conflict with `master` (State, 2026-12-12) is under `src/tab-page/` or `src/pathways/tab-page/`, so the rebase need not move what this entry rests on.

### 9. The four `category*` fields of `PathwayData` are optional in `src/pathways/data/types.ts`: are they this PR's?

Status: resolved, no comment (Brian's note during his pass, 2026-12-14: "pretty sure those aren't going to be optional". They are not this PR's lines, and `master` already has them required, on his own suggestion in #2159)
Rests on: `src/pathways/data/types.ts` at 17925ae6bb, at cd6dbcf710 and on `origin/master` at 22b5ea9b55; the review threads of openedx/frontend-app-learning#2159 on that file

At 17925ae6bb lines 9 to 12 are `category?`, `categoryLabel?`, `categoryBackgroundColor?` and `categoryTextColor?`. `git diff cd6dbcf..HEAD -- src/pathways/data/types.ts` is empty and none of this PR's eight own commits touches the file: the lines are #2159's as of cd6dbcf710, which this branch still carries unsquashed. In #2159 Brian suggested the four fields without the `?` on 2026-12-09 (https://github.com/openedx/frontend-app-learning/pull/2159#discussion_r4863342310), ChrisChV answered "Fixed" with 64c739b on 2026-12-10 and the thread is resolved; 64c739b is not on this branch. `master` has the fields required since the squash 065bc3a90c. The file is one of the six under `src/pathways/data/` that conflict with `master`, so the rebase takes it out of this PR's diff. Nothing in `src` at 17925ae6bb reads a `category*` field outside the type and the fixtures.

The same holds for every file that GitHub's diff shows (78 files, merge base 33f4c773e1) and that none of this PR's own commits touches (`git log --no-merges --name-only HEAD ^cd6dbcf ^33f4c77`), seventeen of them: `src/pathways/data/types.ts` and `__fixtures__/pathways.ts`; `src/pathways/pathways-strip/hooks.ts`, `hooks.test.tsx` and `messages.ts`; `src/slots.tsx`; the five files under `src/slots/CourseInfoStripSlot/`; the six under `src/widgets/CourseInfoStrip/`. What those show is #2159 as of cd6dbcf710 against a `master` that had not yet received it.

The body's "Review only the changes of this PR" link (`open-craft/frontend-app-learning` compare `chris/fal-4397-course-pathway-strip...chris/fal-4398-pathway-tabs`), which Brian moved to on 2026-12-14, resolves to merge base cd6dbcf710 against 17925ae6bb: 17 commits, 87 files. It has none of the seventeen files above, but since e58cd2c merged `master` at 33f4c773e1 into the branch it carries six `master` commits that #2159's branch (840fec5cd7) does not have: a40b7da886 (#2287), 817d7a41f1 (#2290), 5bcb3bb5a9, 37da911351, f6b1b46ca4, 722b48379e (#2293) and 33f4c773e1 (#2291). Twenty-seven of the 87 files are touched by none of this PR's own commits and are those commits' changes: `package-lock.json`; `src/setupTest.js`; `src/pages/CoursePageWrapper.tsx` and the six course pages (`CourseExitPage`, `CoursewarePage`, `DatesPage`, `LivePage`, `OutlinePage`, `ProgressPage`); the nine files under the three `src/slots/ProgressTab*Slot/` directories; `src/course-home/progress-tab/ProgressTab.jsx` and its test; `src/course-home/outline-tab/OutlineTab.jsx`, its test, `messages.ts` and `section-outline/Section.tsx`; `src/course-home/courseware-search/courseware-search.scss`; `src/product-tours/ProductTours.test.jsx`; `src/widgets/OutlineTab/index.test.tsx`. The other sixty are this PR's.

### 10. Is the pathway tab links slot a literal port of the legacy course tab links slot, where the frontend-base app has no such slot?

Status: pending https://github.com/openedx/frontend-app-learning/pull/2231#discussion_r4918568198 (Brian's own words, 2026-12-14 19:01 UTC, in his pending review 6335931003, on `src/tab-page/LoadedTabPage.tsx` line 27, `{aboveMain}`; the text is at the end of this entry; not submitted, so not yet visible to the author). Before that: open (Brian's note during his pass, 2026-12-14, on seeing `PathwayTabLinksSlotProps` in `src/tests/readmeTypes.ts`: it "feels like a 'too literal' port of a pre-frontend-base design for handling links on the tab bar for pathways routes"; not the file he wants to comment on. The mechanism and the solution space are below, nothing picked, nothing drafted)
Rests on: `src/slots/PathwayTabLinksSlot/index.tsx` and `README.md`, `src/pathways/pathway-tabs/PathwayTabsNavigation.tsx`, `PathwayTabLinksList.tsx`, `PathwayTabLink.tsx`, `hooks.ts`, `src/provides.ts`, `src/widgets/LearningHeader/app.tsx`, `src/widgets/CoursewareSearch/app.tsx`, `src/widgets/CourseInfoStrip/app.tsx` and the `src/slots/` listing at 17925ae6bb; 2fd9d73 and 7f08df5 as file stats; `src/plugin-slots/CourseTabLinksSlot/index.tsx` and `src/course-tabs/CourseTabsNavigation.tsx` on `origin/legacy-mfe`; `@openedx/frontend-base` 2.0.0-alpha.21 as built in the #2292 review's `node_modules` (`dist/shell/header/Header.js`, `app.js`, `course-bar/utils.js`, `course-bar/navigation/CourseTabsNavigation.js`); the PR body

What the PR has. `PathwayTabPage` hands `PathwayTabsNavigation` to `LoadedTabPage` as `aboveMain`, so the tab bar is in the page body. `PathwayTabsNavigation.tsx` is a `<nav>` with `div.nav.nav-tabs`, and inside it `PathwayTabLinksSlot`: a frontend-base `<Slot id="org.openedx.frontend.slot.learning.pathwayTabLinks.v1" tabs activeTabSlug>` whose default content is `PathwayTabLinksList`, one `PathwayTabLink` (a router `Link` with `nav-item nav-link`) per tab. The tabs are three constants in `hooks.ts`. The public surface it adds: the slot id, `PathwayTabLinksSlotProps` (`tabs`, `activeTabSlug`), and `PathwayTabLink`, exported from `src/index.ts` for the README's "add a custom tab" example.

Where it comes from. On `legacy-mfe`, `src/course-tabs/CourseTabsNavigation.tsx` renders `<Tabs>` around `CourseTabLinksSlot` (`org.openedx.frontend.learning.course_tab_links.v1`, plugin prop `activeTabSlug`, default content `CourseTabLinksList`). 2fd9d73, written against the legacy app, added `src/plugin-slots/PathwayTabLinksSlot/` and `PathwayTabsNavigation` in that shape; 7f08df5 moved the slot to `src/slots/` as a frontend-base `Slot` with the new id, same structure. The PR body still names the legacy id, `org.openedx.frontend.learning.pathway_tab_links.v1`.

What the frontend-base app does for the course tabs. Nothing in Learning renders them: `src/slots/` at 17925ae6bb has no `CourseTabLinksSlot` and no `CourseTabsNavigationSlot`. The bar is frontend-base's `CourseTabsNavigation`, the widget `org.openedx.frontend.widget.header.courseNavigationBar.v1` in the shell slot `org.openedx.frontend.slot.header.courseNavigationBar.v1`, which `Header.js` renders under the header and the masquerade bar on every route; the widget's condition is `isCourseBarRoute()`, true on the roles apps list under `providesCourseBarRolesId` (Learning's `src/provides.ts`: `learningCourseRole`). It renders Paragon's `Navbar`, `Nav variant="tabs"` and `Nav.Link` straight from the course_home API's tabs, with no slot around the links; the one slot inside it is `org.openedx.frontend.slot.header.courseNavigationBar.extraContent.v1`, which Learning's `CoursewareSearch` widget appends to. Learning already puts three kinds of widget into shell header slots on a role condition: `CourseInfo` and this PR's `PathwayInfo` in `header.primaryLinks.v1`, `CourseInfoStrip` in `header.masqueradeBar.v1`, `CoursewareSearch` in `courseNavigationBar.extraContent.v1`.

So three things in the pathway tab bar follow the legacy course design and not the converted one: it is in the page body and not in the shell's `courseNavigationBar.v1` slot; it is hand-written Bootstrap markup and not Paragon's `Navbar` and `Nav`; and it has a slot around the links with slot props, where the converted course bar has none.

Solution space, each a way to build the same tab bar; the three are independent of each other but for (a) making the other two smaller:

- Where the bar renders. (a) A Learning widget appended to `org.openedx.frontend.slot.header.courseNavigationBar.v1` with `condition: { active: [pathwayRole] }`, the way this PR's own `PathwayInfo` goes into `header.primaryLinks.v1`; the bar then sits where the course bar sits, `PathwayTabPage` no longer passes `aboveMain`, and the widget reads `pathwayId` from `useParams()` as `PathwayInfo` does. Not checked: how the two bars' markup and the page's spacing compare when rendered. (b) The page body, as now.
- Whether there is a slot around the links. (a) None: `PathwayTabsNavigation` renders `PathwayTabLinksList` directly, and `PathwayTabLink`, `PathwayTabLinksSlotProps` and the slot id leave the public surface. With the bar as a widget in a shell slot, replacing or adding to it is a slot operation on that shell slot with no Learning slot needed. (b) Keep it; then the question is the use case for `tabs` and `activeTabSlug` as slot props (`openedx/reviewing.md`, plugin slot contracts: a prop is added only with a known use case). The PR body gives none.
- The markup. (a) Paragon `Nav variant="tabs"` and `Nav.Link`, as the shell's bar. (b) The hand-written classes, as now.

Where a comment on this would anchor: `src/slots/PathwayTabLinksSlot/index.tsx` lines 13 to 17 if it is about the slot; `src/pathways/pathway-tabs/PathwayTabsNavigation.tsx` lines 17 to 26 if it is about the bar as a whole.

Where Brian put it (2026-12-14): on the `aboveMain` line of the generic `LoadedTabPage`, "the crux of the pattern being bad". What he asked on the way, and what was found:

- Whether the course puts anything in `aboveMain`. It does: `src/tab-page/CourseLoadedTabPage.tsx` lines 78 to 87 pass the `outline` `AlertList` (`pageAlerts`). The pathway's use is `src/pathways/tab-page/PathwayTabPage.tsx` line 48, `PathwayTabsNavigation`.
- Where `aboveMain` came from. `git log -S aboveMain origin/master..HEAD` names one commit, 43117ab; the string is not on `origin/master` (22b5ea9b55) or `origin/legacy-mfe`. The idea of a generic "region above `main`" is in the table of Brian's 2026-12-09 comment (the `LoadedTabPage` row), and entries 6 (choice 3) and 7 here spelled out the course's `AlertList` and the pathway's tabs filling it, which was not posted.
- Whether `master` has anything like it. No: `LoadedTabPage` on `master` renders a fixed `<AlertList topic="outline">` above `main`, filled only through `pageAlerts` (alert components keyed by code; one caller, `OutlineTab.jsx`); `TabPage`'s `aboveContent?: ReactNode` renders above the whole frame, outside the column that holds `main` (one use, the outline's screen-reader-only tour button).

The comment as it stands in the pending review (the fourth paragraph added by Brian after the slot's history below was read, still pending, read 2026-12-14):

> I'm not sure if this `aboveMain` prop makes sense to have with `frontend-base`. This PR is currently using it for the tab bar/links for pathways, and the `AlertList` for courses.
>
> `master` just has the `AlertList` hardcoded into a course-specific `LoadedTabPage`.
>
> I'm thinking for this PR it makes sense to follow the pattern course pages use for the tab bar/links instead of making a new slot for the pathway tab bar/links and putting it into this new `aboveMain` prop.
>
> This is a little complicated because courses currently use `frontend-base`'s `org.openedx.frontend.slot.header.courseNavigationBar.v1` slot/`org.openedx.frontend.widget.header.courseNavigationBar.v1` widget. I think it likely makes sense to change that to be a `learningNavigationBar` (or something like that) and add support for pathways there. I'd like to hear @arbrandes's thoughts on this one.
>
> I'm also thinking as a follow-up we should decide how we want to handle this "above main" content for courses to see if there's a more `frontend-base`-y pattern we can use.

Against the solution space above: it asks for "where the bar renders" (a) and "slot around the links" (a), and says nothing of the markup. As first written it did not say which slot "the pattern course pages use" is; the added paragraph names it and goes further than a Learning widget appended to it: the shell's bar itself renamed and taught about pathways, a question for arbrandes. The course bar is frontend-base's own widget in `org.openedx.frontend.slot.header.courseNavigationBar.v1`; it reads `courseId` and the course_home API, so a pathway cannot switch it on through `providesCourseBarRolesId` and would append a widget of Learning's own to that slot.

The history of `org.openedx.frontend.slot.header.courseNavigationBar.v1` (Brian asked, 2026-12-14; from a full clone of openedx/frontend-base at 37876639, `git log -S` for the slot id, the widget ids and the opt-in keys, and the PRs' bodies and comments):

- openedx/frontend-base#106, "Introduce courseNavigationBar on header slot" (diana-villalvazo-wgu, opened 2025-10-15, merged 2026-04-08 as 49427eb8). The body's reason: "3 different repos will need Course Navigation Bar (Learning, Discussions and Instructor), so instead of having repetitive code on 3 different repos" the bar moves "to frontend-base as a slot inside the header", with roles for where it is active, the course metadata fetched by `courseId`, and "an slot for extra content in case MFE needs to add it (current use case: Learning MFE, courseware search)". It was discussed at the 2025-10-09 Frontend Working Group meeting (her comment of 2025-10-31, answering Brian's question on the PR). The commit adds the slot to `shell/header/Header.tsx` under the `<header>` element, the widget `org.openedx.frontend.widget.header.courseTabsNavigation.v1` with a `condition.callback`, the `extraContent.v1` slot, the opt-in key `org.openedx.frontend.provides.courseNavigationRoles.v1`, and ADR 0013 (`provides`). arbrandes's three change-request reviews (2026-01-27 to 2026-02-18) are about loading and error states, the active tab, typing and `navigate()`; no comment on the PR is about a slot around the tab links, and the legacy `course_tab_links` slot is not mentioned.
- openedx/frontend-base#220 (arbrandes, 6e15919a, 2026-04-10): the widget id becomes `org.openedx.frontend.widget.header.courseNavigationBar.v1` and the `provides` value a plain string array.
- openedx/frontend-base#260, "feat: masquerade bar" (arbrandes, f920e646, 2026-05-06): the "course bar". Adds `org.openedx.frontend.slot.header.masqueradeBar.v1` above the navigation slot, moves the code to `shell/header/course-bar/`, and renames the opt-in key to `org.openedx.frontend.provides.courseBarRoles.v1`, with `courseBarMasqueradeRoles.v1` beside it.
- openedx/frontend-base#351 (arbrandes, 16284581, merged 2026-12-09, closing Brian's openedx/frontend-base#347): the two bar slots move from `Header.tsx` to `shell/DefaultLayout.tsx`, so replacing the header's main widget leaves them in place. The 2.0.0-alpha.21 build read earlier in this entry predates it.

The slot id has not changed since #106. Every widget frontend-base itself has put in it is the one course tab bar; no `.md` or `.rst` file on frontend-base `main` names the slot id. ADR 0013's "Rejected alternatives", "Widget operations" ("Each app could register its own widget into the course navigation bar slot with an `active` condition on its role") is about how apps tell the shared course bar where to show, the job `provides` got; it is not about a second, different bar in the slot. The nearest thing to a pathway tabs widget there is Learning's `CourseInfoStrip`, a Learning widget appended to the sibling `masqueradeBar.v1` slot (#2159). A search of issues and PRs in openedx/frontend-base and openedx/frontend-app-learning for `course_tab_links`, `CourseTabLinksSlot` and `CourseTabsNavigationSlot` returned nothing.

Who uses the shell's bar today, for the rename the updated comment floats (GitHub code search of the `openedx` org, 2026-12-14): `providesCourseBarRolesId` is set in four apps, openedx/frontend-app-learning (`src/provides.ts`), openedx/frontend-app-discussions (`src/app.ts`), openedx/frontend-app-instructor-dashboard (`src/provides.ts`) and openedx/frontend-app-communications (`src/provides.ts`). The slot id `courseNavigationBar` is named outside frontend-base in Learning's `CoursewareSearch` widget (`extraContent.v1`) and in openedx/frontend-base-compat, `src/mappings/slotMaps/learning.ts` (default branch at 23ca839914), which maps the two legacy Learning slots onto it with this comment: "Course tabs: now the shell's course navigation bar. The shell renders the tab links itself, from the course home API, so there is no slot holding just the links. Inserts on `course_tab_links` land right after them, and Hide on its defaults is a no-op." There `org.openedx.frontend.learning.course_tabs_navigation.v1` maps to `courseNavigationBar.v1` and `org.openedx.frontend.learning.course_tab_links.v1` to `courseNavigationBar.extraContent.v1`. That is the one written statement found that the conversion dropped the slot around the tab links on purpose.
