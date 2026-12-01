# Review: openedx/frontend-app-catalog#183 — fix: respect ENABLE_COURSE_SORTING_BY_START_DATE

https://github.com/openedx/frontend-app-catalog/pull/183

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

First pass done at head 5b86e4350d, 2026-12-01. Nothing posted, no comments drafted.

What the PR does: `fetchCourseListSearch` (`src/data/course-list-search/api.ts`) now reads `getAppConfig(appId).ENABLE_COURSE_SORTING_BY_START_DATE` itself and sends `enable_course_sorting_by_start_date=true` only when the config is `true` and `searchString` is empty. The `enableCourseSortingByStartDate` parameter is removed from `useCourseListSearch`, `CourseListSearchParams` and the one call site that passed it (`CoursesList.tsx`). On master, `CatalogPage.tsx` calls `useCourseListSearch({ searchString: searchQuery })` without the parameter, so the catalog page always sent `false`; the home page sent the config value.

Where it stands on GitHub: rpenido requested changes on 2026-11-04 (the first commit computed the value in `CatalogPage.tsx` and `useState` froze it), the author took rpenido's preferred refactor in 5b86e43, rpenido approved on 2026-11-05 with "tested using the instructions from the PR". CI is green. The author asked Brian on 2026-11-30 when he might look.

Read of it: the change is correct and small. One finding introduced by the PR (entry 1: the hook tests now pass only because of describe order). One question that is Brian's call (entry 2: with `ENABLE_COURSE_DISCOVERY` on, legacy never sorted the courses page by start date). The rest is small (entry 5).

Run locally at this head: `npm run lint` passes; `npm run test -- src/data/course-list-search` passes (43 tests). Not run: the app in a browser against a platform with mixed start dates; that rests on rpenido's approval checklist only.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-01 | 586f5f6d7f | 5b86e4350d | whole diff, PR body, all comments and the one review thread | none yet; ledger entries 1 and 2 open |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Do the `useCourseListSearch` tests still stand on their own?

Status: open
Rests on: `src/data/course-list-search/__tests__/courseListSearch.test.tsx`, `src/data/course-list-search/api.ts` at 5b86e4350d

No, and the PR introduced it. The file now mocks `getAppConfig` as a bare `jest.fn()` for the whole module (new line 15), and `mockedGetAppConfig.mockReturnValue({ ENABLE_COURSE_SORTING_BY_START_DATE: true })` is set only in the `beforeEach` of `describe('fetchCourseListSearch')` (new lines 26-30). `describe('useCourseListSearch')` has its own `beforeEach` that calls `jest.clearAllMocks()`, which keeps mock implementations, so its tests pass only because the first describe ran before them and left the return value behind.

Observed: `npm run test -- src/data/course-list-search/__tests__/courseListSearch.test.tsx --coverage=false -t "useCourseListSearch"` gives 8 failed, 2 passed, 23 skipped. The failing tests receive `TypeError: Cannot read properties of undefined (reading 'ENABLE_COURSE_SORTING_BY_START_DATE')` from `fetchCourseListSearch`. The same file run whole passes.

On master the hook tests do not touch `getAppConfig` (api.ts has no call to it), so this is from this change. Fix size: one line, either moving the `mockReturnValue` to a `beforeEach` at the top-level describe or repeating it in the second describe's `beforeEach`.

### 2. Is sorting the catalog page by start date what legacy did?

Status: open (Brian's call whether to raise)
Rests on: `src/data/course-list-search/api.ts` at 5b86e4350d; openedx/openedx-platform `lms/djangoapps/courseware/views/views.py` and `lms/static/js/discovery/models/search_state.js`, openedx/edx-search `src/search/views.py` and `src/search/api.py`, default branches read 2026-12-01

Depends on `ENABLE_COURSE_DISCOVERY`.

- Discovery off: legacy `courses()` builds the list server-side and sorts it, `sort_by_start_date` when `ENABLE_COURSE_SORTING_BY_START_DATE` is on, `sort_by_announcement` otherwise (views.py lines 307-317). The MFE has no server-side list; `CatalogPage` always goes through the search endpoint, and `ENABLE_COURSE_DISCOVERY` only gates the search field (`CourseCatalogSearchFieldSlot`) and `isFilterable` on the data table. So on master the MFE lost the start-date sort in this configuration, and the PR restores it.
- Discovery on: legacy `courses()` skips the sort, and the legacy discovery JS posts `search_string`, `page_size`, `page_index` and the filter terms to `/search/course_discovery/` with no sort field (`search_state.js` lines 63-69). `enable_course_sorting_by_start_date` did not exist in edx-search until openedx/edx-search#205 (merged 2025-09-03, FC-86). So legacy never sorted the discovery-enabled courses page by start date, with or without a query. The PR sorts it by start date when the query is empty. That is new behaviour relative to legacy in this configuration; the PR description states the intention (same order as the home page, relevance when there is a query) but does not mention legacy.

Backend side is fine: `course_discovery` runs the value through `normalize_bool` (openedx/edx-search#239), so the string `'false'` is false, and `course_discovery_search` adds `SortField(name="start", ...)` only when it is true.

Not checked: the sort direction of that `SortField` against legacy `sort_by_start_date`. The home page already sends the flag on master, so that is not this PR's change.

### 3. Is rpenido's frozen-value finding fixed at head?

Status: resolved, no comment
Rests on: `src/data/course-list-search/api.ts`, `src/data/course-list-search/hooks.ts` at 5b86e4350d

Yes. The decision is made per request inside `fetchCourseListSearch` from `params.searchString`, and `params` is in the `useQuery` key, so a changed search string refetches with a fresh value. Nothing about sorting is held in `useState` any more. The new `it.each` covers the four config and query combinations at the api layer. Thread: https://github.com/openedx/frontend-app-catalog/pull/183#discussion_r4469544984 (anchored on `CatalogPage.tsx`, which is no longer in the diff).

### 4. Does removing `enableCourseSortingByStartDate` break a consumer?

Status: resolved, no comment
Rests on: `src/index.ts`, `package.json`, `src/data/course-list-search/types.ts`, `src/home/components/courses-list/CoursesList.tsx` at 5b86e4350d

No. `package.json` exports only `./dist/index.js`, and `src/index.ts` exports `catalogApp`, `catalogRoutes` and slot prop types; neither `useCourseListSearch` nor `CourseListSearchParams` is among them. The two call sites of the hook are `CatalogPage.tsx` and `CoursesList.tsx`, and no slot passes the parameter. `CoursesList.tsx` still uses `getAppConfig` and `appId` (line 75, `NON_BROWSABLE_COURSES`), so its imports are not left unused; lint passes.

### 5. Small things, held for a quality pass

Status: parked
Rests on: `src/data/course-list-search/api.ts`, `src/data/course-list-search/__tests__/courseListSearch.test.tsx`, `README.rst` at 5b86e4350d

All from this change.

- The `it.each` title has no placeholder, so all four rows report as "should conditionally respect ENABLE_COURSE_SORTING_BY_START_DATE" and the `_label` column is never shown. `%s` in the title would use it.
- `api.ts` line 9: `import { appId } from '@src/constants';` sits after the `import type` line, below the relative imports. Lint accepts it.
- `api.ts` line 36: the `: boolean` annotation is inferred already.
- `README.rst` line 143 says "Enable start-date sorting in the catalog search." and does not say the flag is ignored when there is a search query. The PR does not touch the README.
- A whitespace-only `searchString` is truthy, so it would turn the sort off; nothing in `src/catalog` trims. Pre-existing handling of the string, new consequence.
