# Review: openedx/frontend-app-catalog#183 — fix: respect ENABLE_COURSE_SORTING_BY_START_DATE

https://github.com/openedx/frontend-app-catalog/pull/183

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

Landed. Brian merged it on 2026-12-11 at 06:30:23Z as f728269054, from head c7d9e58011. That head was one commit on master 33e3e174c3: the author squashed the two earlier commits, applied the entry 1 fix, and rebased over the renames of openedx/frontend-app-catalog#174 to #177 on 2026-12-11 ("rebased! It was a bit fiddly due to a lot of renaming happening, but I think I caught everything. I did a spot check on my devstack to confirm it's still working.", https://github.com/openedx/frontend-app-catalog/pull/183#issuecomment-7611719941). GitHub reports MERGEABLE and CLEAN, and every check passes at c7d9e58 (test, commitlint, version-check, codecov/patch, codecov/project, openedx/cla).

Brian approved at head 5b86e4350d on 2026-12-01 (https://github.com/openedx/frontend-app-catalog/pull/183#pullrequestreview-6138144822), rpenido on 2026-11-05. Both approvals sit on 5b86e43; the review decision still reads APPROVED at c7d9e58. Brian on 2026-12-11, before the rebase: "It looks like this has conflicts again and needs another quick rebase. Once that's done I'll be happy to land it!" (https://github.com/openedx/frontend-app-catalog/pull/183#issuecomment-7611288820).

What the PR does: `fetchCatalogSearch` (`src/data/catalog-search/api.ts`) reads `getAppConfig(appId).ENABLE_COURSE_SORTING_BY_START_DATE` itself and sends `enable_course_sorting_by_start_date=true` only when the config is `true` and `searchString` is empty. The `enableCourseSortingByStartDate` parameter is removed from `useCatalogSearch`, `CatalogSearchParams` and `CatalogList.tsx`. On master the catalog page always sends `false`; the home page sends the config value.

Since the approved head, compared by the `+`/`-` lines of both diffs with the old names mapped to the new ones (`git range-diff` pairs nothing across the squash and the renames): same five files under their new paths, same changes, with two differences. The test file's `beforeEach` that sets the `getAppConfig` return value moved from `describe('fetchCatalogSearch')` to the top-level describe (entry 1, addressed). The `api.ts` import line now also carries `getAuthenticatedHttpClient`, which master added. No `enableCourseSortingByStartDate` is left anywhere under `src`.

Entry 9 (`CatalogSearchParams`, an exported type since #174, loses the `enableCourseSortingByStartDate` field) is settled: Brian on 2026-12-11, no non-alpha 1.0 has shipped, so there is no released version to break; and the type reaches no slot.

Nothing is open. The author's second reply on the entry 1 thread, "I wonder if it would be worth changing the tests to use `--randomize` by default, to catch these issues. I see a couple of other tests (unrelated to this PR) failing sometimes with randomize on." (https://github.com/openedx/frontend-app-catalog/pull/183#discussion_r4883690283), got Brian's answer on 2026-12-11: "That sounds like a good topic for the frontend working group!" (https://github.com/openedx/frontend-app-catalog/pull/183#discussion_r4884042168). Read at 2026-12-11 after that reply: head still c7d9e58, OPEN, CLEAN, APPROVED.

Entry 5 (small things) was never posted; all of it was still in the diff at the merge. Entries 2, 7 and 8 are settled by the approval.

Run locally at c7d9e58011: `npm run test -- src/data/catalog-search/__tests__/catalogSearch.test.tsx --coverage=false -t "useCatalogSearch"` gives 10 passed, 29 skipped; `npm run test -- src/data/catalog-search src/home src/catalog --coverage=false` gives 13 suites, 186 tests passed; `npm run lint` exits 0 with one warning, in `src/slots/CourseCatalogDataTableSlots/__tests__/slotContracts.test.tsx`, a file the PR does not touch. Not run by this review: the app in a browser against a platform with mixed start dates.

Closed 2026-12-11: merged.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-01 | 586f5f6d7f | 5b86e4350d | whole diff, PR body, all comments and the one review thread; history of the sort flag; master and ADR 0003 | approve (Brian, pullrequestreview-6138144822); then one non-blocking comment, entry 1 (pullrequestreview-6138230424) |
| 2026-12-11 | 33e3e174c3 | c7d9e58011 | whole diff against the approved one, line by line with renames mapped; comments and threads since 2026-12-01; `src/index.ts` on master | none; entry 9 raised and settled with Brian the same day, no comment; merged by Brian as f728269054 |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Do the `useCourseListSearch` tests still stand on their own?

Status: posted https://github.com/openedx/frontend-app-catalog/pull/183#discussion_r4759533269
Brian's approval of 2026-12-01 went up without it; he then asked for it as a comment that says it is by Claude, with a proposed fix. Draft: `review-183-comments.md` comment 1. The fix (return value set in a `beforeEach` at the top-level describe) was applied in the code worktree and reverted: the hook describe alone gives 10 passed, the whole file 33 passed, lint passes.
Rests on: `src/data/course-list-search/__tests__/courseListSearch.test.tsx`, `src/data/course-list-search/api.ts` at 5b86e4350d; `src/data/catalog-search/__tests__/catalogSearch.test.tsx` at c7d9e58011
Addressed at c7d9e58011 (author, 2026-12-11: "addressed :)", and on the PR "I've also addressed the test mock issue"). The whole `beforeEach`, `jest.clearAllMocks()` and the `mockReturnValue`, now sits at the top-level describe (lines 25 to 29); the suggestion had left `clearAllMocks` in the inner describe. Observed at c7d9e58011: the hook describe alone gives 10 passed, 29 skipped. The thread is resolved.

At 5b86e4350d: no, and the PR introduced it. The file now mocks `getAppConfig` as a bare `jest.fn()` for the whole module (new line 15), and `mockedGetAppConfig.mockReturnValue({ ENABLE_COURSE_SORTING_BY_START_DATE: true })` is set only in the `beforeEach` of `describe('fetchCourseListSearch')` (new lines 26-30). `describe('useCourseListSearch')` has its own `beforeEach` that calls `jest.clearAllMocks()`, which keeps mock implementations, so its tests pass only because the first describe ran before them and left the return value behind.

Observed: `npm run test -- src/data/course-list-search/__tests__/courseListSearch.test.tsx --coverage=false -t "useCourseListSearch"` gives 8 failed, 2 passed, 23 skipped. The failing tests receive `TypeError: Cannot read properties of undefined (reading 'ENABLE_COURSE_SORTING_BY_START_DATE')` from `fetchCourseListSearch`. The same file run whole passes.

On master the hook tests do not touch `getAppConfig` (api.ts has no call to it), so this is from this change. Fix size: one line, either moving the `mockReturnValue` to a `beforeEach` at the top-level describe or repeating it in the second describe's `beforeEach`.

### 2. Is sorting the catalog page by start date what legacy did?

Status: resolved, no comment
Decided: Brian approved on 2026-12-01 without raising the legacy difference.
Rests on: `src/data/course-list-search/api.ts` at 5b86e4350d; openedx/openedx-platform `lms/djangoapps/courseware/views/views.py` and `lms/static/js/discovery/models/search_state.js`, openedx/edx-search `src/search/views.py` and `src/search/api.py`, default branches read 2026-12-01

Depends on `ENABLE_COURSE_DISCOVERY`.

- Discovery off: legacy `courses()` builds the list server-side and sorts it, `sort_by_start_date` when `ENABLE_COURSE_SORTING_BY_START_DATE` is on, `sort_by_announcement` otherwise (views.py lines 307-317). The MFE has no server-side list; `CatalogPage` always goes through the search endpoint, and `ENABLE_COURSE_DISCOVERY` only gates the search field (`CourseCatalogSearchFieldSlot`) and `isFilterable` on the data table. So on master the MFE lost the start-date sort in this configuration, and the PR restores it.
- Discovery on: legacy `courses()` skips the sort, and the legacy discovery JS posts `search_string`, `page_size`, `page_index` and the filter terms to `/search/course_discovery/` with no sort field (`search_state.js` lines 63-69). `enable_course_sorting_by_start_date` did not exist in edx-search until openedx/edx-search#205 (merged 2025-09-03, FC-86). So legacy never sorted the discovery-enabled courses page by start date, with or without a query. The PR sorts it by start date when the query is empty. That is new behaviour relative to legacy in this configuration; the PR description states the intention (same order as the home page, relevance when there is a query) but does not mention legacy.

Backend side is fine. The MFE posts to `/search/unstable/v0/course_list_search/`, served by `course_list_search`, which like `course_discovery` delegates to `_course_discovery` (`src/search/views.py` lines 142-154). That function runs the value through `normalize_bool` (openedx/edx-search#239), so the string `'false'` is false, and `course_discovery_search` adds `SortField(name="start", ...)` only when it is true.

Not checked: the sort direction of that `SortField` against legacy `sort_by_start_date`. The home page already sends the flag on master, so that is not this PR's change.

### 3. Is rpenido's frozen-value finding fixed at head?

Status: resolved, no comment
Rests on: `src/data/course-list-search/api.ts`, `src/data/course-list-search/hooks.ts` at 5b86e4350d; the changed lines of `src/data/catalog-search/api.ts` and `hooks.ts` at c7d9e58011 are the same apart from the import line

Yes. The decision is made per request inside `fetchCourseListSearch` from `params.searchString`, and `params` is in the `useQuery` key, so a changed search string refetches with a fresh value. Nothing about sorting is held in `useState` any more. The new `it.each` covers the four config and query combinations at the api layer. Thread: https://github.com/openedx/frontend-app-catalog/pull/183#discussion_r4469544984 (anchored on `CatalogPage.tsx`, which is no longer in the diff).

### 4. Does removing `enableCourseSortingByStartDate` break a consumer?

Status: stale (2026-12-11), replaced by entry 9
Rests on: `src/index.ts`, `package.json`, `src/data/course-list-search/types.ts`, `src/home/components/courses-list/CoursesList.tsx` at 5b86e4350d
The `src/index.ts` read here was the PR branch's, which predated openedx/frontend-app-catalog#174. Master's had already gained the type exports when this was written.

At 5b86e4350d: no. `package.json` exports only `./dist/index.js`, and `src/index.ts` exports `catalogApp`, `catalogRoutes` and slot prop types; neither `useCourseListSearch` nor `CourseListSearchParams` is among them. The two call sites of the hook are `CatalogPage.tsx` and `CoursesList.tsx`, and no slot passes the parameter. `CoursesList.tsx` still uses `getAppConfig` and `appId` (line 75, `NON_BROWSABLE_COURSES`), so its imports are not left unused; lint passes.

### 5. Small things, held for a quality pass

Status: parked, never posted
Decided: Brian landed the PR on 2026-12-11 with these listed to him and none posted. On the last bullet he asked whether it was new to the PR: as an outcome, no. On master `CatalogPage.tsx` line 31 calls `useCatalogSearch({ searchString: searchQuery })` with no sort parameter, so every catalog-page request sends `false`, a whitespace-only search included; with the PR that input still sends `false`. What the PR's `!searchString` adds is that an empty search and a whitespace-only one now differ. Confirmed only by the URL route (`searchParams.get('search_query') || ''`); whether the search field can submit whitespace-only, and what the backend does with it, were not traced.
Rests on: `src/data/course-list-search/api.ts`, `src/data/course-list-search/__tests__/courseListSearch.test.tsx`, `README.rst` at 5b86e4350d; re-read at c7d9e58011, where the `api.ts` lines are 8 and 72 in `src/data/catalog-search/api.ts` and all five still hold

All from this change.

- The `it.each` title has no placeholder, so all four rows report as "should conditionally respect ENABLE_COURSE_SORTING_BY_START_DATE" and the `_label` column is never shown. `%s` in the title would use it.
- `api.ts` line 9: `import { appId } from '@src/constants';` sits after the `import type` line, below the relative imports. Lint accepts it.
- `api.ts` line 36: the `: boolean` annotation is inferred already.
- `README.rst` line 143 says "Enable start-date sorting in the catalog search." and does not say the flag is ignored when there is a search query. The PR does not touch the README.
- A whitespace-only `searchString` is truthy, so it would turn the sort off; nothing in `src/catalog` trims. Pre-existing handling of the string, new consequence.

### 6. Does the history say why master sorts only the home page?

Status: resolved, no comment (nothing stated; what follows is what the history shows)
Rests on: full clone of openedx/frontend-app-catalog at f96913a; PRs openedx/frontend-app-catalog#18 and #33, openedx/edx-search#205, openedx/openedx-platform#37130, bodies and comments read 2026-12-01

`git log -S"enableCourseSortingByStartDate" --all` lists three commits:

- 1cf6194, openedx/frontend-app-catalog#18 (2025-10-03, peterkulko), "Home page course list section". Moved the catalog page's data layer from `src/catalog/data` to the shared `src/data/course-list-search`, added the parameter there with a default of `false`, and passed the config value from the new `CoursesList.tsx` only. `CatalogPage.tsx` in the same commit calls `useCourseListSearch()` with no arguments. The body does not mention sorting; under "Legacy templates" it links `courses_list.html` and `course.html`. No review comment or reply on the PR is about sorting.
- a71048e, openedx/frontend-app-catalog#33 (2025-10-22, peterkulko), "Added filtration for Catalog page". Reshaped the parameter into the hook's params object and the type; `CatalogPage.tsx` still passes nothing. Body and comments do not mention sorting.
- 0413582 (2026-08-30, arbrandes), "fix: keep the sort setting across course list refetches". Message: "fetchData rebuilt the query params without enableCourseSortingByStartDate, so a caller's choice reverted to false on the first refetch." It preserves the per-caller design and calls it "a caller's choice".

The backend parameter came from openedx/edx-search#205 (merged 2025-09-03), whose body says it lets "consumers ... opt into sorting course results by start date". ormsbee asked there why it is a separate variable instead of a `sort_by` parameter. openedx/openedx-platform#37130 exposed the setting to the MFE with no statement of which pages use it.

So no PR, commit message or comment says "the catalog page is deliberately not sorted". Inference, mine: master is the shape legacy had with `ENABLE_COURSE_DISCOVERY` on. Legacy `index()` (`common/djangoapps/student/views/management.py` lines 166-174) sorts the home page list by the flag; legacy `courses()` does not sort when discovery is on (entry 2). The FC-86 work ported page by page from the legacy templates, which fits a faithful port better than an oversight, but nobody wrote that down.

### 7. Does ADR 0003 on master make this change short-lived?

Status: resolved, no comment
Decided: Brian approved on 2026-12-01 and cited the ADR's lines 68-69 in the review body as the reason the refactor makes sense, not as a reason to hold the PR.
Rests on: openedx/frontend-app-catalog master at f96913a, `docs/decisions/0003-use-a-generic-catalog-search-endpoint.rst`, `src/data/catalog-search/urls.ts`

The ADR arrived with openedx/frontend-app-catalog#174 (rpenido, merged 2026-11-16, after rpenido's approval of this PR on 2026-11-05). Status: Proposed, with a section "Unresolved backend assumptions (keep ADR Proposed)". It replaces `/search/unstable/v0/course_list_search/` with `/search/v1/catalog_search/` and says:

- "``enable_course_sorting_by_start_date`` is not part of the contract: the endpoint tolerates and ignores it, and the frontend removes it."
- Ordering: "With a search string: backend relevance, descending. Without a search string: backend-defined catalog ranking."
- Frontend cutover: "Switch the request URL to ``/search/v1/catalog_search/`` in the same release as the backend change, remove the sort flag ..."

Master still posts to the old endpoint (`getCatalogSearchUrl` in `src/data/catalog-search/urls.ts`, with a comment that the URL switches once the new endpoint is available) and still has the parameter in `api.ts`, `hooks.ts`, `types.ts` and `CoursesList.tsx`. So today the PR's change would work after a rebase, and under the ADR as proposed the flag stops having any effect at cutover, on the home page as well. The ADR does not say whether `ENABLE_COURSE_SORTING_BY_START_DATE` feeds the "backend-defined catalog ranking".

The rebase itself is a path change: the PR's edits to `src/data/course-list-search/{api,hooks,types}.ts` and its test file land on the renamed `src/data/catalog-search` files; #175 and #185 also changed that directory since the PR's base.


### 8. Why is the change in `api.ts` and not in `CatalogPage.tsx`?

Status: resolved, no comment
Decided: Brian's review body of 2026-12-01 states his reading publicly, that moving everything to `api.ts` "will make for a cleaner move to the new API" given ADR 0003.
Rests on: commits cb9c456 and 5b86e43 of the PR, review thread https://github.com/openedx/frontend-app-catalog/pull/183#discussion_r4469544984, commits of openedx/frontend-app-catalog#174

The first commit (cb9c456) did change only `CatalogPage.tsx`: it passed `enableCourseSortingByStartDate: !searchQuery ? getAppConfig(appId).ENABLE_COURSE_SORTING_BY_START_DATE === true : false` to `useCourseListSearch`. That did not work, because the value depends on the search query and the hook keeps the parameter in `useState` (read once on mount) and `fetchData` copies `prevParams.enableCourseSortingByStartDate` (from 0413582), so typing or clearing a query never changed what was sent. rpenido's thread reports this and offers two fixes: keep the parameter, pass the config unchanged, and apply `!searchString` in `fetchCourseListSearch`; or ("which I prefer") drop the parameter everywhere and read the config in `fetchCourseListSearch`. The author took the second in 5b86e43.

Two things are separate here (corrected 2026-12-01 after Brian pointed out the first write-up merged them):

- The bug forced only the `!searchString` rule into `fetchCourseListSearch`. Both of rpenido's options do that.
- Reading the config in `api.ts` and removing the `enableCourseSortingByStartDate` parameter is the second option, a refactor rpenido preferred. The comment gives no reason for the preference. The first option, with `CatalogPage.tsx` passing the raw config, would also have fixed the bug, in about one line each in `CatalogPage.tsx` and `api.ts`; what landed touches five files.

The thread does not mention ADR 0003 or the new endpoint. The ADR text "the endpoint tolerates and ignores it, and the frontend removes it" was already in rpenido's open #174 at c6f24b27f3 (2026-10-27), a week before the thread (2026-11-04), so rpenido knew the flag was planned to go. Brian's reading is that the refactor is early cleanup for that; it fits the timeline and is not written anywhere.

### 9. Does removing `enableCourseSortingByStartDate` change an exported type?

Status: resolved, no comment
Decided: Brian on 2026-12-11, in chat: "we haven't shipped a non-alpha 1.0 yet so there's no released version to break". He asked what in the app uses the type and whether it reaches a slot; it does not (trace below).
Rests on: `src/index.ts`, `src/data/catalog-search/types.ts`, `src/data/catalog-search/api.ts`, `src/data/catalog-search/hooks.ts`, `src/catalog/CatalogPage.tsx`, `src/home/components/catalog-list/CatalogList.tsx`, `src/slots/CourseCatalogDataTableSlots/CatalogDataTableSlot/index.tsx` at c7d9e58011; `git tag --contains 56bc146` and `git tag --contains 5e4948f` in the code worktree; `npm view @openedx/frontend-app-catalog dist-tags versions`, read 2026-12-11

Yes. Facts, no verdict:

- `src/index.ts` lines 40 to 46 export the types `CatalogSearchParams` and `CourseListSearchParams` (the latter `@deprecated`, an alias of the former, `types.ts` line 106). The PR removes the optional field `enableCourseSortingByStartDate?: boolean` from `CatalogSearchParams` (`types.ts`, old line 35).
- Not new in this PR: the field is on master. The export came with openedx/frontend-app-catalog#174 (56bc146, 2026-11-16), which is after rpenido's approval of this PR and before Brian's.
- Released in: v1.0.0-alpha.5 through v1.0.0-alpha.9, all on npm; `latest` points at 1.0.0-alpha.9. No stable 1.x exists, and no `release/*` tag contains the frontend-base conversion (5e4948f), so every release that has the export is an alpha.
- Not changed before in those alphas: `CatalogSearchParams` has had the same five fields since the export was added.
- What a consumer can do with it: import the type. Nothing the package exports takes or returns it; its only uses are `fetchCatalogSearch` (`api.ts` line 61) and `useCatalogSearch` (`hooks.ts` lines 19, 20 and 42), and neither is exported. No slot prop type refers to it. A consumer's object literal typed `CatalogSearchParams` that sets `enableCourseSortingByStartDate` would stop compiling.
- The commit subject is `fix:`, and neither the commit body nor the PR description mentions the type.
- ADR 0003 on master (lines 68 to 69) already says the frontend removes the flag at cutover (entry 7).

Trace at c7d9e58011. `git grep "CatalogSearchParams\|CourseListSearchParams"` over the whole tree gives eleven lines in four files, none in a test or a slot:

- `types.ts` lines 31 and 106: the interface and its deprecated alias.
- `index.ts` lines 41 and 43: the two type exports.
- `api.ts` line 61: the parameter of `fetchCatalogSearch`.
- `hooks.ts` line 19, the argument of `useCatalogSearch` as `Partial<CatalogSearchParams>`; line 20, the `useState` that holds the params; line 42, the object `fetchData` builds for `setParams`.

The value stays inside the hook: it is the `useQuery` key and the argument to `fetchCatalogSearch`, and `useCatalogSearch` returns `CatalogSearchHook` (`data`, `isLoading`, `isFetching`, `isError`, `error`, `fetchData`), which has no params field. `fetchData` takes `DataTableParams`, a different type whose `filters` is an array of `{ id, value }`. The two callers, `CatalogPage.tsx` line 31 and `CatalogList.tsx` line 35, pass object literals in and take `data`, the flags and `fetchData` out. The one slot that gets anything request-shaped is `CatalogDataTableSlot`, whose `handleFetchData` prop is `(params: DataTableParams) => void` (lines 39 and 49).
