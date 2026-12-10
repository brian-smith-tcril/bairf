# Review: openedx/frontend-app-catalog#177 — feat: add pathways and category filters to the catalog page [FC-0137]

https://github.com/openedx/frontend-app-catalog/pull/177

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

Fourth of the five PRs split out of openedx/frontend-app-catalog#169 (rpenido, open-craft fork); #174, #175, #185 and #176 are merged, and the draft #178 (slot docs) is stacked on this branch. The body says "#176 is already merged, so the diff against `master` is this PR only. Review the last 2 commits here." True at the head: merge base 73d4028294 is `master`'s tip, and the range is two commits, 5729e1a `feat: add pathways and category filters to the catalog page` (14 files) and a0a8ae6 `feat: rename the header explore link` (`src/widgets/CatalogHeader/messages.js` only), 15 files, +334/-48, of which 236 added lines are tests.

What the diff does: the catalog page's `CardView` gets `CatalogDataTableResultCard` as its `CardComponent`, which sends a `type: 'pathway'` row to a new slot `org.openedx.frontend.slot.catalog.catalogDataTablePathwayCard.v1` and every other row (loading rows included) to the existing course card slot; `transformAggregationsToFilterChoices` gets a "Categories" header for the `category` aggregation and takes each choice's name from the aggregation's `labels` map when it has one; the page heading "Explore courses", the empty state "No courses available" and the anonymous header link "Explore courses" become "Explore", "No items available" and "Explore", each under a new message id; the shared mock gets a `category` aggregation.

GitHub at 2026-12-09: opened 2026-10-28, a draft from 2026-10-29 until rpenido marked it ready on 2026-12-08 16:36 UTC with "This is the next one @brian-smith-tcril!" (the only human comment). Reviews requested of Brian and kdmccormick since 2026-11-16. No review, no inline comment, no thread. All six checks pass, mergeable, codecov reports every modified line covered. The timeline cross-references openedx/openedx-platform#39205 (rpenido, 2026-10-29); not read.

2026-12-09, effort opened on Brian's word ("let's dig into 177") and a first read by Claude of the whole diff for dealbreakers and bigger conversations, against the archived records of #174, #175 and #176. Not run yet: `npm ci` in the code worktree, the suite, and the body's `pathway-demo-mock.patch` has not been applied. Brian has not read the diff or this ledger.

Claude's read, for Brian to confirm or correct: no dealbreaker found. The slot is the one the #174 review expected and follows what was decided on #176 (entry 2). Two things in the tests look like rebase residue and are candidate comments (entries 3 and 4). Two things are Brian's call and are reported as facts only: the four message ids that change (entry 5), and the course wording the page keeps beside the new "Explore" (entry 6). The rest is small (entry 7). Nothing drafted, nothing posted.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-09 | 73d4028294 | a0a8ae6ecb | effort opened; the PR body, every comment and the timeline; the whole diff (`git diff origin/master..HEAD`, both commits) read by Claude for dealbreakers and bigger conversations; at the head `src/data/catalog-search/{api,types,utils,urls}.ts`, `src/catalog/{CatalogPage.tsx,utils.ts,messages.ts}`, the card view, course card, data table and home pathway card slots, `src/generic/{course-card,pathway-card}/types.ts`, `src/__mocks__/catalogSearch.ts`, `src/widgets/CatalogHeader/*`, ADR 0003 lines 105 to 175; the archived records of #174, #175 and #176. Not run, suite not run, Brian has not read it | none |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. What does the page do on `master` today, and what changes for a site with no pathways?

Status: resolved, no comment (context for the entries below; Claude's read, 2026-12-09)
Rests on: `src/slots/CourseCatalogDataTableSlots/CatalogDataTableCardViewSlot/index.tsx` and `src/catalog/CatalogPage.test.tsx` at `origin/master` 73d4028294 and at a0a8ae6ecb; `src/data/catalog-search/urls.ts`, `api.ts` and `src/catalog/utils.ts` at a0a8ae6ecb

On `master` (released as `1.0.0-alpha.8`) the card view passes `CardComponent={CatalogDataTableCourseCardSlot}` for every row, so a pathway row in a mixed response renders as a course card; `master`'s test asserts as many `course-card`s as there are results (five, two of them pathways). This PR is what ends that.

The app still posts to `/search/unstable/v0/course_list_search/` (`urls.ts`), which returns no pathways and no `category` aggregation, so on a real site at this head no pathway card and no Categories filter appear. What a courses-only site does get from this PR is the copy: the heading "Explore" for "Explore courses", the empty state "No items available" for "No courses available", and the anonymous header link "Explore" for "Explore courses".

The response side was already in place before this PR: `normalizeCatalogSearchResponse` keeps `terms` and `labels` keys verbatim, and `labels?` is on the aggregation types; neither file is in this diff.

### 2. Is `catalogDataTablePathwayCard.v1`'s contract what the stack decided?

Status: resolved, no comment (Claude's read, 2026-12-09; rests on decisions Brian made on #174, #175 and #176, listed here so they are not raised again)
Rests on: `src/slots/CourseCatalogDataTableSlots/CatalogDataTableCardViewSlot/{index.tsx,CatalogDataTablePathwayCardSlot/index.tsx}`, `src/slots/HomePathwayCardSlot/index.tsx`, `src/generic/pathway-card/types.ts`, `src/index.ts`, `src/slots/README.md` at a0a8ae6ecb; archived `review-174.md` entry 3, `review-175.md` entry 7, `review-176.md` entries 6 and 9

- New `v1` id under the renamed prefix, no `idAliases`, the card as default content, props type exported from `src/index.ts`. The #174 review named it in advance: "#177's pathway card is expected as `catalogDataTablePathwayCard` beside it".
- Its props are the same twelve optional fields as `homePathwayCard.v1`, `category` included. Decided (Brian, 2026-12-08, #176): `category` stays a slot prop. The duplicated interface (now declared three times: `PathwayCardProps`, `HomePathwayCardSlotProps`, `CatalogDataTablePathwayCardSlotProps`) and the optional category props were not raised on #176.
- `src/slots/README.md` links to the new slot's directory, which has no `README.md` at this head. Decided (Brian, 2026-12-08, #176): the pathway card READMEs stay in #178.
- The dispatch is a `switch` on `original?.type` with `pathway` and a default to the course card, the shape Brian asked for on #175 for the home list (comment 1 there).
- The deprecated `courseCatalogDataTableCardView.v1` still gets `displayData={courseDisplayData}`; its default content now renders pathway rows from the table. Decided (Brian, 2026-11-17 and 2026-11-19, #175): what a `CardView` reads from the enclosing `DataTable` is not part of the slot API. Not a finding, not raised.
- The body's fourth bullet (the deprecated ids keep `totalCourses` and course-only data, the new ids carry `totalItems` and the mixed response) describes what #175 landed; no line of this diff does it.

### 3. Three test titles and one comment go from `catalogData.total` to `courseData.total`

Status: pending https://github.com/openedx/frontend-app-catalog/pull/177#discussion_r4874016660 (drafted and added by Claude on Brian's word, 2026-12-10, to his pending review 6281640225; not submitted)
Rests on: `src/catalog/CatalogPage.test.tsx` lines 1044, 1066, 1105 and 1194 at a0a8ae6ecb; `git log origin/master -S` for each string; `src/catalog/CatalogPage.tsx` line 26; `git grep courseData -- src/catalog` outside tests (no hit)

#174 (56bc146) renamed these four lines to `catalogData.total` when the page local became `catalogData`; the #174 review asked for the last stale title to follow (entry 8 there). This diff turns the same four lines back to `courseData.total`. The page's local is still `catalogData` and nothing outside the tests in `src/catalog` is named `courseData`. The body does not mention it. From this change; the fix is dropping four one-line hunks. Reads as a rebase conflict resolved to the branch's older text.

### 4. The course card test asserts `course.data.content.number ?? ''` where `master` asserts `course.data.number`

Status: pending https://github.com/openedx/frontend-app-catalog/pull/177#discussion_r4874100540 (drafted and added by Claude on Brian's word, 2026-12-10, to his pending review 6281640225; not submitted). Held at first, posted after the history below and a reworded body
Rests on: `src/catalog/CatalogPage.test.tsx` line 634 at a0a8ae6ecb and line 633 at `origin/master`; `CatalogDataTableCourseCardSlot/index.tsx` line 32; `src/generic/course-card/types.ts`; `src/__mocks__/catalogSearch.ts`

The slot maps `courseNumber: courseData?.data.number`, a required string. The test now reads `content.number`, an optional field the slot does not read, and falls back to `getByText('')` if it is missing. The two fields hold the same value in every mock row, so the test passes either way. The body does not mention it. From this change; the fix is dropping the hunk. Same reading as entry 3.

Added 2026-12-10, when Brian came back to this one. It is the same kind of thing as entry 3: an earlier PR of the stack changed the line and this PR's commit carries the older spelling. `git log -S"content.number" -- src/catalog/CatalogPage.test.tsx` gives three commits: 5356743 (#31, 2025-10-08) wrote `getByText(course.data.content.number)`; adb7edf (#175, merged 2026-12-01) changed it to `getByText(course.data.number)` in the same hunk that moved the loop to `mockCourseResults`; 5729e1a (this PR, authored 2026-10-27, before #175 merged) has `course.data.content.number ?? ''`. #175's record noted that change at the time and called it fine: the mock rows are typed since #175, `content.number` is optional, and `data.number` is the field the card shows. At this head line 634 is the only read of `content.number` in `src`; `HomePage.test.tsx` lines 179 and 201 and `CourseCard.test.tsx` all read `data.number`. The draft in `review-177-comments.md` section 4 was reworded from a question to this fact, and Brian took the reworded version ("the reworded version works").

### 5. Four message ids change with their text

Status: open, Brian's call; facts only (2026-12-09)
Rests on: `src/catalog/messages.ts`, `src/widgets/CatalogHeader/messages.js`, `src/home/components/catalog-list/messages.ts` at a0a8ae6ecb; `git tag`, `npm view @openedx/frontend-app-catalog versions`; openedx/openedx-translations `translations/frontend-app-catalog/src/i18n/transifex_input.json` on its default branch

- `category.catalog.alert.no-courses-available` → `category.catalog.alert.no-items-available`, and its `-message` sibling. The new ids and texts are already on `master`: `src/home/components/catalog-list/messages.ts` defines both with the same text since #176, so after this PR the two files define the same two ids.
- `category.catalog.explore-courses` → `category.catalog.explore` ("Explore courses" → "Explore").
- `category.header.explore-courses` → `category.header.explore` ("Explore courses" → "Explore"). The message key `exploreCourses`, the component `ExploreCoursesLinkMenuItem` and the widget id `headerLinkExploreCourses.v1` keep their names.
- Released versions containing the old ids: `1.0.0-alpha.0` to `1.0.0-alpha.8`, all prereleases; no stable version exists.
- All four old ids are in openedx-translations' `transifex_input.json` for this app. Whether any language has translated them was not checked.
- In each case the English text changes with the id, so a translation under the old id would be of the old text.

### 6. The mixed page keeps course wording beside the new "Explore"

Status: open, Brian's call whether any of it is a question for the author or for product (2026-12-09; nothing drafted)
Rests on: `src/catalog/messages.ts`, `src/widgets/CatalogHeader/{messages.js,app.tsx,DiscoverLinkMenuItem.jsx}`, `src/home/components/catalog-list/messages.ts` at a0a8ae6ecb; archived `review-174.md` entry 5; `src/widgets/LearnerDashboardHeader/messages.js` in the #878 review's code worktree at eee39fb2ba

None of these lines is in the diff. What the catalog page still says at this head: the document title "Courses | {siteName}" (`courses.page.title`), the search placeholder "Search for a course", the "Course types" filter (the `modes` facet), and on the home page "View all courses". The #174 review listed this copy and left it for "where the page changes, #175 or later" (entry 5 there, not raised then); this PR takes the heading, the empty state and the anonymous header link out of that list.

The header, across the two apps: the logged-in link to this page is "Discover new" in the catalog's own header (`headerLinkDiscover.v1`, untouched here), while openedx/frontend-app-learner-dashboard#878 renames the dashboard header's link to the same page to "Explore". After both land, a signed-in learner sees "Explore" on the dashboard and "Discover new" on the catalog; an anonymous visitor sees "Explore".

### 7. Small things, held

Status: parked (Claude's list, 2026-12-09; none drafted)
Rests on: the files named in each bullet at a0a8ae6ecb

All from this change.

- `src/catalog/utils.ts` line 39: the label lookup is gated on `key === 'category'` and returns early with a second copy of the choice object. ADR 0003 puts `labels` on `aggs.category` only, so the gate matches it; the type and the normalizer allow `labels` on any aggregation.
  - Brian flagged this hunk first on his own read (2026-12-10). Facts added then: the choice name now has three sources in two code paths (label; `getLanguageName`; `capitalize`), where the same result is one expression, `aggValue.labels?.[termKey] ?? (language ? … : capitalize)`, about three changed lines.
  - A `category` slug with no label falls through to `capitalize(termKey)` (`computer-science` renders "Computer-science"; `utils.test.ts` asserts exactly that). ADR 0003 says a slug unknown to the registry fails the response, so on the generic endpoint that fallback is a state the ADR rules out, with one case the ADR leaves unstated: whether the reserved slug `course` has a registry label. The answer is backend-side (openedx/openedx-platform#39205, not read).
  - The check is truthiness, so an empty-string label also falls back.
- `CatalogPage.test.tsx`, `should render pathway cards with correct content`: the `categoryLabel` assertion sits in an `if` on a field `PathwayData` makes required. Pending https://github.com/openedx/frontend-app-catalog/pull/177#discussion_r4874017853 (drafted and added by Claude on Brian's word, 2026-12-10, to his pending review 6281640225; not submitted).
- `CatalogPage.test.tsx`: the `resolveRouteByRole` mock now resolves `org.openedx.frontend.role.pathwayDetail`, and no assertion reads a pathway card's link. No route has that role at this head; #176's entry 2 held the same kind of point and it was never raised.
- `CatalogDataTableCardViewSlot/index.tsx` line 65: `CatalogDataTableResultCard` is exported only for its test.
- The mock's `category` aggregation has no `labels`, and the body's step 4 says the filter lists the mock terms "with their display labels"; what shows is the capitalized slug fallback.
- No test renders the page and asserts the Categories filter; the transform is covered in `utils.test.ts`.

### 8. The early return in `transformAggregationsToFilterChoices`

Status: pending https://github.com/openedx/frontend-app-catalog/pull/177#discussion_r4873773520 (Brian's own comment, added 2026-12-10 14:22 UTC to his pending review 6281640225; not submitted)
Rests on: `src/catalog/utils.ts` lines 36 to 56 at a0a8ae6ecb

Moved out of entry 7's first bullet. From this change (lines 39 to 45); the fix is one hunk in this file, about ten lines, no test changes.

The head returns early from the `filterChoices` callback with a second copy of the choice object that differs only in `name`. Brian's comment suggests a `getTermName(termKey)` helper defined inside the per-aggregation callback, with three plain `if`/`return` cases (category label, `getLanguageName`, `capitalize`) and one choice object. Same behaviour as the head, the `key === 'category'` gate and the truthiness check included. The file's own precedent for a local helper is `createFilterKey` in `compareFilters`.

Decided (Brian, 2026-12-10), so these are not offered again: the module-level helper `getTermName(key, termKey, aggValue.labels, intl.locale)` has a bad call site, though its `if` logic is fine; a `categoryLabel` constant plus `||` over the `language` ternary is hard to follow; `name: aggValue.labels?.[termKey] || displayName` with the gate dropped is no better.

Not in the comment, still in entry 7: whether the `key === 'category'` gate should exist, and the `capitalize` fallback for a category slug that ADR 0003 says always has a label.

Not checked: the snippet has not been applied and run.

### 9. `CatalogDataTableResultCard`, the course-or-pathway dispatcher

Status: pending https://github.com/openedx/frontend-app-catalog/pull/177#discussion_r4873891615 (Brian's own comment, added 2026-12-10 14:29 UTC to his pending review 6281640225; not submitted). It is a `suggestion` on line 38 that puts `case 'course':` above `default:`, the home list's shape; the other bullets below are not in it
Rests on: `src/slots/CourseCatalogDataTableSlots/CatalogDataTableCardViewSlot/{index.tsx,index.test.tsx}`, `src/home/components/catalog-list/CatalogList.tsx` at a0a8ae6ecb; the archived record of #175 (entries 7 and 8)

All of it is from this change (`index.tsx` lines 22 to 41, 56 and 65).

- Why it exists: Paragon's `CardView` takes one `CardComponent` and renders it for every row of the enclosing `DataTable`. On `master` that is `CatalogDataTableCourseCardSlot`; here it is this component, which picks a card slot per row. Brian's own #175 comment of 2026-11-19 sketched `<CardView CardComponent={ResultCard} />` and left the choice between the two card slots to it.
- Against the home list's `switch` (`CatalogList.tsx` lines 98 to 104, the shape Brian asked for on #175: `pathway` its own case, `course` and `default` the course card): this one has `case 'pathway'` and a bare `default`, no `case 'course':` label. Since #175's normalization `type` is `'course' | 'pathway'`, so `default` here takes `'course'` and also `original` being absent.
- `original?.type`: `CardView` renders skeleton cards with `isLoading` and no row, so those go through `default` to the course card slot (`index.test.tsx`, `renders the course card slot for loading rows without a result`). A loading grid is course-card skeletons whatever the results turn out to be. Named as a cost on #175 (2026-11-19): "#177's dispatcher keeps a `default` for the skeleton cards".
- It is a plain component declared in the card view slot's `index.tsx`, with a named export added at line 65 that only `index.test.tsx` imports (entry 7).
- Types: `original?: CatalogSearchResult`; TypeScript narrows it to `Pathway` in the first case and `Course | undefined` in `default`, which is what the two slots' `original` props take.
- Settled on #175 and not raised: the deprecated `courseCatalogDataTableCardView.v1` slot wraps the same `CardView`, so its default content draws pathway cards too (entry 2).
