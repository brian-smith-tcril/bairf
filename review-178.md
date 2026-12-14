# Review: openedx/frontend-app-catalog#178 — fix: clean up the card slot props and add docs for Pathways slots [FC-0137]

https://github.com/openedx/frontend-app-catalog/pull/178

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

Last of the five PRs split out of openedx/frontend-app-catalog#169 (rpenido, open-craft fork; his closing comment there lists #174, #175, #176, #177, #178), against `master`, and the base of navinkarkera's drafts #179 → #180 → #181 → #182. #174 to #177 are merged (reviews archived). Two commits on the merge base f728269054 (#183): de57dc2 `refactor: clean up the card slot props` (8 files, +64/-114) and 8462715 `docs: document pathway card slots` (17 files, +416/-5, eight of them screenshots). The body: new READMEs and screenshots for `HomePathwayCardSlot` and `CatalogDataTablePathwayCardSlot`; README updates for the card view, catalog course card, home course card and home courses list slots; and code that removes `isLoading` from `PathwayCard` and three card slots, derives the pathway slot props and `PathwayCardProps` from one shape built on `PathwayData`, and removes "the dead pass-through in the catalog card view. No behavior change." It discloses Claude Haiku 5.5 for the split and the description.

rpenido's comment to Brian, 2026-12-11 18:14 UTC (https://github.com/openedx/frontend-app-catalog/pull/178#issuecomment-7630269033): "This is the next one in the stack", then "It was originally a docs-only PR, but I found some issues and fixed them here", the two issues being that `isLoading` is not used in `PathwayCard` and that `CatalogDataTableCourseCardSlot` never renders with `isLoading: true`, then "Since they were introduced in previous PRs in this chain, I removed them from the slot without a version bump. Let me know if you think it is an issue."

GitHub at 2026-12-14 19:40 UTC: head 84627152ac, unchanged since the last force-push of 2026-12-11 20:50 UTC; check rollup success, mergeable, merge state behind (`master` is 8833b89bb6); review requested of Brian and kdmccormick; no review from anyone, no thread; labels "FC" and "open-source-contribution".

2026-12-14, effort opened on Brian's word. His first focus: the fixes the comment names, and whether they are fixes to things from this stack "as opposed to just random fixes for other stuff" (entry 1). Read: the PR body and comments, de57dc2 whole, and of 8462715 only its stat and the hunks in three READMEs under the card view. Claude's read; Brian has not read it. Three of the four `isLoading` removals, and everything else de57dc2 changes, are in code #176 and #177 added. The fourth is not: `isLoading` on `CatalogDataTableCourseCardSlot` is a documented slot prop from the legacy MFE (#63 and #70, 2025-12), in the Ulmo and Verawood tags and in every alpha since `v1.0.0-alpha.1`. Nothing passes it at the head, as rpenido says, but his "introduced in previous PRs in this chain" does not hold for that one. Nothing run, `npm ci` has not been run in the code worktree yet, nothing drafted, nothing raised. Not read: the rest of 8462715. Waiting on Brian: what to make of entry 1.

2026-12-14 21:41 UTC, Brian answered rpenido on the PR himself (https://github.com/openedx/frontend-app-catalog/pull/178#issuecomment-7714823857; entry 1, decided): the `isLoading` removal is ok, as a `fix:`, tracked in #184. On the way there entry 1 grew: the prop has been forwarded by the slot in every version and set by no caller at any commit, the frontend-base conversion (#137) included; the catalog table's only card loading visual is the image cap skeleton. GitHub at 21:45 UTC: head still 84627152ac, mergeable, no review from anyone, no inline thread, review still requested of Brian and kdmccormick. Waiting on rpenido for whatever he changes in answer. On the next sync: the type of the commit that carries the removal (now `refactor:` under a `fix:` PR title), and whether #184 has the entry. Still not a review pass: the rest of 8462715 is unread, nothing has been run, `npm ci` has not been run in the code worktree yet.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-14 | f728269054 | 84627152ac | effort opened; Claude's read, Brian has not read it, for entry 1 only: the PR body and comments; de57dc2 whole (8 files); of 8462715 the stat and the hunks in `CatalogDataTableCourseCardSlot/README.md`, `README.courseCatalogDataTableCardView.v1.md` and the card view `README.md`; `git log --follow`, `git blame -C` and `git log -S` at the base f728269 for the eight files, and `git tag --contains` for the commits they name, in a regular clone of openedx/frontend-app-catalog; the slot and its README at `release/ulmo.1`; `src/catalog/CatalogPage.tsx` lines 66 to 140 and `CatalogDataTableSlot/index.tsx` lines 76 to 110 at the head; openedx/paragon `src/DataTable/CardView.jsx` whole and the `isLoading` lines of `src/DataTable/index.jsx` at `v23.23.0`. The rest of 8462715 not read, not run, suite not run | none yet: entry 1 open |
| 2026-12-14 | f728269054 | 84627152ac | | |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Are the fixes in de57dc2 fixes to things this stack added?

Status: posted https://github.com/openedx/frontend-app-catalog/pull/178#issuecomment-7714823857 (Brian's own comment to rpenido, 2026-12-14 21:41 UTC; nothing drafted by Claude). Brian's question, 2026-12-14: "for those fixes i want to make sure they're fixes related to things from this stack as opposed to just random fixes for other stuff".
Decided (Brian, in that comment): removing `isLoading` is ok; it goes in as a `fix:` and is tracked in openedx/frontend-app-catalog#184. Settled, not to be raised again.
Rests on: de57dc2 whole and three README hunks of 8462715 at 84627152ac; `git log --follow`, `git blame -C`, `git log -S'isLoading'` and `git tag --contains` in a regular clone of openedx/frontend-app-catalog at `master` 8833b89bb6, blamed at the base f728269; the slot's `index.tsx`, `types.ts` and `README.md` at `release/ulmo.1` and `git grep isLoading` on them at `release/verawood.2`; `git grep 'isLoading='` over non-test `src` at `release/ulmo.1`, 5e4948f and f728269; `src/catalog/CatalogPage.tsx` lines 66 to 140, `CatalogDataTableSlot/index.tsx` lines 76 to 110 and `src/index.ts` lines 28 to 40; openedx/paragon `src/DataTable/CardView.jsx` and `src/DataTable/index.jsx` at `v23.23.0`, the version in the head's `package-lock.json`; the archived record `review-archive/frontend-app-catalog-177`, entry on `CatalogDataTableResultCard`. Nothing run.

The stack is #174, #175, #176, #177 and this PR (rpenido's closing comment on #169). What de57dc2 changes, and where the changed lines came from:

| What de57dc2 changes | Lines from | First tag |
|---|---|---|
| `PathwayCard` and `PathwayCardProps` (`src/generic/pathway-card/index.tsx`, `types.ts`): `isLoading` removed; `pathwayId`, `name`, `org`, `itemCount` and the four `category*` fields required and typed from `PathwayData`; the `pathwayId ?` guard on the route, `(categoryLabel \|\| '')` and `itemCount !== undefined` dropped | 73d4028, #176 | `v1.0.0-alpha.8` |
| `HomePathwayCardSlot` and `HomePathwayCardSlotProps`: `isLoading` removed, `original` required, the props type an alias of `PathwayCardProps` | 73d4028, #176 | `v1.0.0-alpha.8` |
| `CatalogDataTablePathwayCardSlot` and `CatalogDataTablePathwayCardSlotProps`: the same | 33e3e17, #177 | `v1.0.0-alpha.9` |
| `CatalogDataTableResultCard` in the card view slot's `index.tsx`: no longer takes or forwards `isLoading` | 33e3e17, #177 | `v1.0.0-alpha.9` |
| `CatalogDataTableCourseCardSlot` and `CatalogDataTableCourseCardSlotProps`: `isLoading` removed (four lines) | 8f08693, #63 (2025-12-01), which added the slot; the prop shape is 3eb4e9a, #70; carried through 5e4948f, #137 | `release/ulmo.1` |
| `PathwayCard.test.tsx` (two tests removed, one reworded, four `category*` values added to the fixture) and the card view `index.test.tsx` (one test reworded) | 73d4028, #176 and 33e3e17, #177 | |

So four of the five source rows are in code the stack added, shipped only in `v1.0.0-alpha.8` to `.10`. The fifth is not from the stack.

The course card slot's `isLoading`, in full:

- It has been a slot prop since the slot was added in the legacy MFE. At `release/ulmo.1` the slot is `org.openedx.frontend.catalog.course_catalog_page.data_table.course_card`, `isLoading` is in its `pluginProps`, and its README says "`isLoading` - Boolean. Indicates whether the course card is currently in a loading state." with an example that does `if (isLoading) { return <Card isLoading />; }`. 3eb4e9a is in all seven `release/ulmo.*` and `release/verawood.*` tags and in all ten `v1.0.0-alpha.*` tags.
- What the stack did to this slot before this PR: #174 (56bc146, `v1.0.0-alpha.5`) renamed the id to `org.openedx.frontend.slot.catalog.catalogDataTableCourseCard.v1` with `org.openedx.frontend.slot.catalog.courseCatalogDataTableCourseCard.v1` as an alias, and renamed the props type to `CatalogDataTableCourseCardSlotProps` with `CourseCatalogDataTableCourseCardSlotProps` kept as a `@deprecated` alias. #177 put `CatalogDataTableResultCard` between `CardView` and the slot, forwarding `isLoading`. Neither added the prop.
- The README at the base still documents it: "`isLoading?: boolean` — whether the card is in a loading state." (line 10), and the "custom component using the slot's props" example destructures it from `CatalogDataTableCourseCardSlotProps` and returns `<Card isLoading />` (lines 119 and 126). The two card view READMEs' examples pass `isLoading={false}` to `CatalogDataTableCourseCardSlot`. 8462715 removes those five lines.

rpenido's observation is accurate at the head: nothing sets it. That is a fact about the code and not a reason to remove the prop; see Brian's correction and the history below.

- `CatalogDataTableSlot/index.tsx` gives `DataTable` no `isLoading`; the same at `release/ulmo.1`, at 5e4948f and at the base (no `isLoading=` in non-test `src` outside the two card components and, at the base, `CatalogDataTableResultCard`).
- Paragon's `CardView` at `v23.23.0` reads `isLoading` from `DataTableContext` (the `DataTable` prop, default `false`). When it is set it renders `SkeletonCardComponent`, by default its own `DefaultSkeletonCardComponent`, and not `CardComponent`; otherwise `<CardComponent {...row} />`, a react-table row, which has no `isLoading`.
- `CatalogPage.tsx` returns `<Loading />` while the query's `isLoading` is true, before the table is rendered.

So at this slot the prop has been `undefined` on every render, and the new comment in the card view slot ("CardView renders its own skeletons while loading and never passes an isLoading prop here") matches Paragon. That corrects the archived #177 record, which says "`CardView` renders skeleton cards with `isLoading` and no row, so those go through `default` to the course card slot": at `v23.23.0` it does not, and the test that sentence leaned on (`renders the course card slot for loading rows without a result`) is the one de57dc2 rewords.

Brian's follow-up, 2026-12-14: "that's just saying 'let's make sure plugin authors have access to a variable to let them know about the loading state' - is he saying that doesn't work on `master` (or legacy-mfe)?" Yes: rpenido's words are "the `CatalogDataTableCourseCardSlot` never renders with `isLoading: true`, because the Catalog page renders its own skeletons", and the code agrees on every line checked, read not run:

| Ref | Locked `@openedx/paragon` | `DataTable` given `isLoading` | `CardView` given `SkeletonCardComponent` | First load | Refetch |
|---|---|---|---|---|---|
| `master` 8833b89 | 23.23.0 | no | no | `CatalogPage.tsx` returns `<Loading />` | `placeholderData: (previousData) => previousData` in `useCatalogSearch` |
| `legacy-mfe` 4120c85 | 23.19.2 | no | no | the same | the same, in `useCourseListSearch` |
| `release/verawood.2` 0435acd | 23.19.2 | no | no | the same | the same |
| `release/ulmo.1` 2b170d2 | 23.18.2 | no | no | the same | the same |

- openedx/paragon `src/DataTable/CardView.jsx` is byte-identical at `v23.18.2`, `v23.19.2` and `v23.23.0`: `<CardComponent {...row} />` and nothing else, and skeletons through `SkeletonCardComponent`, so the bullets above hold for the legacy versions too.
- `isFetching` from the search hook goes to `useCatalog`, `useSearch` and the filter-progress effect in `CatalogPage.tsx`; it is never passed to `DataTable`.
- So the README's "whether the card is in a loading state" has never been true at this slot, on `master` or in a legacy release. A plugin's `if (isLoading)` branch has never run.
- rpenido's "because" is off in one word: the catalog page renders no skeleton cards at all. `<Loading />` is a Paragon `Spinner` in a `vh-100` div (`src/generic/loading-spinner/index.tsx`), a refetch keeps the previous results in the table, and `skeletonCardCount` is passed to a `CardView` whose skeleton branch is never reached. The conclusion is the same.
- Where the prop does work: `HomeCourseCardSlot`. `src/home/components/catalog-list/CatalogList.tsx` line 53 on `master` (`CoursesList.tsx` line 49 on the legacy refs) renders `<HomeCourseCardSlot ... isLoading />` for the loading grid, which is why the PR keeps it there. The two slots have had the same props shape and README text since `release/ulmo.1`.

Brian's correction, 2026-12-14, of Claude's chat line "Giving plugin authors a loading state on the catalog page would be new behavior, not something this PR takes away": "that's bullshit. that implies that there was never an intention to give plugin authors that ability. what we do know is based on reading the code that functionality is currently broken. functionality being broken doesn't mean we can just drop it." So this entry reads the prop as documented and not working, and "make it work" is one of the choices below.

Did it ever get a value, and what broke it (Brian, 2026-12-14: "dig through the history, let's see if it used to get a value and was broken (possibly by my frontend-base conversion on master, or possibly earlier on legacy-mfe)"). Read, not run; dates are commit dates.

| Commit | What the catalog page did about loading |
|---|---|
| 5356743, #31, 2025-10-08 | `<DataTable isLoading={isLoading}>` with `<CardView CardComponent={CourseCard} />`. The page returns `<Loading />` first while `isLoading`, so the prop was `false` whenever the table rendered |
| a71048e, #33, 2025-10-22 | `isLoading={isFetching}`, `skeletonCardCount={3}`, and `placeholderData` in the search hook. Body item 6: "Skeleton cards are displayed while data is loading during pagination." The table has a loading state on every refetch |
| 5a4f439, #42, 2025-11-20 | `isLoading={isFetching}` removed from `DataTable`; `skeletonCardCount` becomes `Math.min(displayData?.total ?? DEFAULT_PAGE_SIZE, DEFAULT_PAGE_SIZE)` |
| 8f08693, #63, 2025-12-01 | the slots are added. `CourseCatalogDataTableCourseCardSlot` takes `({ original: courseData, isLoading }: CourseCardProps)` and passes `pluginProps={{ courseData, isLoading }}`; its README has the "loading state" sentence. `DataTable` has no `isLoading` |
| 3eb4e9a, #70, 2025-12-04 | the slot gets its own props type with `isLoading?: boolean` |
| `release/ulmo.1`, 2025-12-19 | first release tag |
| 5e4948f, #137, 2026-07-21 | the frontend-base conversion moves `src/plugin-slots` to `src/slots`; the loading lines are the same in its parent 57259f5 and in 5e4948f |

- The slot's `isLoading` has had no value at any commit on any ref. Paragon side: `src/DataTable/CardView.jsx` is byte-identical at all 14 versions this repo's lock has named (23.4.5, 23.9.0, 23.12.2, 23.14.9, 23.15.2, 23.16.0, 23.17.0, 23.18.0, 23.18.1, 23.18.2, 23.19.1, 23.19.2, 23.22.0, 23.23.0), last changed on Paragon's default branch by e6b1f7a90e (2023-04-24), and it gives `CardComponent` the row and nothing else. App side: `git log --all -G'isLoading='` over non-test source names eight commits (#18, #31, #33, #42, #63, #70, #176, #177), and in none is a value handed to the data table's card component; #177's `CatalogDataTableResultCard` forwards its own never-set prop.
- So no commit broke it. Not #137: nothing about loading changed there. Not later on `legacy-mfe`: the slot was this way in the commit that added it.
- Not part of this, though Claude first reported it as if it were: `DataTable`'s own `isLoading`, on from #33 to #42. Brian, 2026-12-14: "i don't see how my #42 removal ties into this at all, that was related to isLoading on the DataTable component". He is right. That prop decides whether `CardView` shows its skeleton component in place of the rows and is never handed to a `CardComponent`; while it was on, `CardView` showed Paragon's `DefaultSkeletonCardComponent` and not `CourseCard`. With `isLoading={isFetching}` back on the table the slot's `isLoading` would still be `undefined`. The slot's prop is the card's own, set only by whoever renders the slot, as the home page's list does.
- For reference only, the #42 change to the table's prop. Brian's #42 review of 2025-11-14: "with search on type the skeleton cards popping in and out feels quite jumpy/sudden." openedx/paragon#3991, opened by him that day for the jumpiness, is still open. His thread on the line `isLoading={isFetching}`, https://github.com/openedx/frontend-app-catalog/pull/42#discussion_r2528782723: "I tried just removing this" (an empty suggestion) "and with the image cap loading change I like it a lot better", with two recordings on a simulated slow network; peterkulko, 2025-11-18: "Agree, removed". The image cap change is openedx/paragon#3992 (`skeletonDuringImageLoad`, merged 2025-11-17). His thread of the same day, https://github.com/openedx/frontend-app-catalog/pull/42#discussion_r2526807597, gave the `skeletonCardCount` value that also landed, which is why `skeletonCardCount` is passed to a `CardView` whose skeleton branch has been unreachable since #42.
- How the slot came to have the prop: at #63 both `HomeCourseCardSlot` and the new slot typed their props with `CourseCardProps` (`{ original?: Course; isLoading?: boolean }`), the card component's own props type, and both READMEs carry the identical sentence. That replaces the inference in the bullet above with what the commit shows.
- What the slot was meant to do with it is not stated in what was searched: the bodies, comments, review bodies and inline comments of #31, #33, #42, #63 and #70 for `isLoading`, `isFetching`, "skeleton" and "loading". On #63 the one match is a suggestion thread on the slot's `pluginProps` (`courseData,`); on #70 it is Brian's thread on `src/generic/course-card/index.tsx` about `original` and `isLoading` in `CourseCard`. The README sentence is the only statement of intent found.

The dig done again, kept to the slot's own prop (Brian, 2026-12-14: "you were super confused when you did the previous dig apparently. try again."). Read, not run. This supersedes the timeline table above as the answer to "did it used to get a value"; that table is about `DataTable`'s prop.

Three separate loading visuals exist, and the first pass mixed them:

| Visual | Where it lives | What turns it on | In the catalog table |
|---|---|---|---|
| Whole-card skeleton | `CourseCard`: `<Card isLoading={isLoading}>`, four `react-loading-skeleton` elements (image, header, section, footer, per `CourseCard.test.tsx`) | the card's `isLoading` prop, which each card slot forwards | not reached: the slot's `isLoading` arrives `undefined` |
| Card cap skeleton | `CourseCard`: `<Card.ImageCap skeletonDuringImageLoad>`, added in #42 with openedx/paragon#3992 | nothing from outside; Paragon's `CardImageCap` shows it until the image's `onLoad` | live, on every card while its image loads |
| `CardView` skeleton cards | Paragon `CardView`: `skeletonCardCount` of `SkeletonCardComponent` | `DataTable`'s `isLoading` | not reached since #42: `DataTable` is given no `isLoading` |

Brian, 2026-12-14, on Claude's "Nothing on the catalog page renders a card in a loading state today": "we have skeleton and the card cap skeleton". The card cap skeleton is live on every catalog card, so that sentence was wrong. Not established: which skeleton Brian's first word means, and whether he has seen skeleton cards in the table on a running build; by the code the other two are not reached there, and nothing here was run.

The slot's file, at the six commits on any ref that touch it:

| Commit | The slot and `isLoading` |
|---|---|
| 8f08693, #63 | added: `({ original: courseData, isLoading }: CourseCardProps)`, `pluginProps={{ courseData, isLoading }}`, `<CourseCard original={courseData} isLoading={isLoading} />` |
| 3eb4e9a, #70 | own props type; `isLoading` is the first key of `courseCardProps`, which goes to `pluginProps` and is spread on `CourseCard`. The file is unchanged from here to 57259f5, the parent of #137 |
| 5e4948f, #137 | `<PluginSlot ... pluginProps={courseCardProps}>` becomes `<Slot id=... {...slotProps}>` around `<CourseCard {...slotProps} />`. `isLoading` is read from the component's props and passed on exactly as before |
| 49373e2 | commas to semicolons in the two types |
| 56bc146, #174 | the renames and the alias |
| adb7edf, #175 | the file moves, unchanged |

Its callers, at the six commits where a mention of the component in non-README source changes (#63, #70, #137, #174, #175, #177): from #63 through #175 the one use is `CardComponent={...}` on `CardView`, the other hit being the barrel export; from #177 it is `<CatalogDataTableCourseCardSlot original={original} isLoading={isLoading} />` inside `CatalogDataTableResultCard`, which is itself the `CardComponent`. `legacy-mfe` has the same single `CardComponent=` use. So at every commit the slot's props are what `CardView` hands a `CardComponent`, the row.

Tests: on `legacy-mfe` none renders the slot or the table's cards with `isLoading`; the `isLoading` lines in `CatalogPage.test.tsx` are the mocked search hook, `true` once, for the spinner. On `master` the one is #177's `renders the course card slot for loading rows without a result`, which calls `CatalogDataTableResultCard` directly with `isLoading: true`.

Result: the slot has forwarded `isLoading` to plugins and to `CourseCard` in every version, through the conversion included, and `CourseCard` knows what to do with it. What has not existed at any commit is a caller that sets it. So it did not use to get a value; #137 did not break it and nothing on `legacy-mfe` did.

Brian, 2026-12-14: "i could have sworn the whole card skeleton stuff was working at one point". Two things in the history fit that, read not watched:

- Whole skeleton cards in the catalog table, a71048e (#33) to 5a4f439 (#42): `<DataTable isLoading={isFetching}>` with `skeletonCardCount={3}` made `CardView` show three of Paragon's `DefaultSkeletonCardComponent` (`<Card isLoading>` with an image cap, a section and a footer) on every refetch. #33's body item 6 and Brian's captions there ("Clicking - goes to loading state", "the 1 loading state row") describe it. It was Paragon's card and not `CourseCard`, and no slot existed yet.
- The home page's loading grid: `CourseCard`'s own whole-card skeleton through `<HomeCourseCardSlot ... isLoading />`, since 1cf6194 (#18) and still on `master` and `legacy-mfe`.

What is not in the history: `CourseCard`'s whole-card skeleton in the catalog table. Before #31 the page was a spinner and then a `CardGrid` of `<CourseCard course={course} />`. The unsquashed branches of #31, #33, #42, #63 and #70 (`refs/pull/<n>/head`; 2, 2, 10, 4 and 2 commits) have one commit each touching these lines, matching the squashed result, and no `SkeletonCardComponent` in any commit. Commits force-pushed away from those branches and local experiments cannot be seen.

Brian's read, 2026-12-14, not yet a decision on the PR: "we got rid of the whole table loading leading to 1 row of skeletons because of https://github.com/openedx/paragon/issues/3991, and i guess we just don't change/show anything until we actually get data, so there's never any loading state for a card beyond the imagecap (which doesn't seem like the thing we'd want to pass to the isLoading slot prop)". The code agrees on each part: the #42 removal and openedx/paragon#3991 are from the same day and the same jumpiness; a refetch keeps the previous cards through `placeholderData` and `isFetching` reaches nothing that renders, while the first load is the page spinner with no table; and the image cap's state is `showImageCap` inside Paragon's `CardImageCap`, set by the image's `onLoad`, which neither `CourseCard` nor the slot can read.

Brian's lean on choice 2, 2026-12-14, "likely" and so not yet a Decided line: "it seems to me like removal is likely ok, `isLoading` isn't a state the default content of the slot handles, and it's been broken in the slots since it was added". Checked against the code:

- "Broken in the slots since it was added" holds for all three slots de57dc2 removes it from. On `master` the only render of a card slot with a loading prop set is `<HomeCourseCardSlot ... isLoading />` (`CatalogList.tsx` line 53); `HomePathwayCardSlot` is rendered with `original` alone (line 99), and the two data table card slots get `CatalogDataTableResultCard`'s never-set prop.
- "Isn't a state the default content handles" needs one word changed: the default content is `CourseCard`, which does handle `isLoading` (the whole-card skeleton, `isClickable={!isLoading}`, the badge hidden). What holds is that the table never puts a card in that state.
- Where the removed prop has shipped: under the legacy slot id in `release/ulmo.1` to `release/verawood.2`, which this PR does not touch (base `master`); under the frontend-base ids only in `v1.0.0-alpha.1` to `v1.0.0-alpha.10`, the only `v*` tags there are. #174 already renamed this slot's id and props type in this cycle.

Still open if choice 2 lands on removal: choice 1 (here or its own PR) and choice 3 (the body's "No behavior change", and rpenido's "introduced in previous PRs in this chain", which is not true of this one slot).

Brian's comment on the PR, 2026-12-14 21:41 UTC, https://github.com/openedx/frontend-app-catalog/pull/178#issuecomment-7714823857: "@rpenido I did some digging into `isLoading` and I think it's ok to remove. It seems that slot prop has _never_ been properly populated, and the closest thing to a loading state we have for course cards is the image cap loading state (which isn't the same as the query loading state)." / "I think it can be removed with a `fix:` and we can track it in https://github.com/openedx/frontend-app-catalog/issues/184." That settles the three choices: 2 is removal, 1 is here, 3 is a `fix:` and an entry in #184, the "DEPR Tracking" issue Brian opened 2026-11-06, whose one comment (2026-11-17) lists #174's deprecations.

Facts at the time of that comment: the PR title has been `fix: clean up the card slot props and add docs for Pathways slots [FC-0137]` since rpenido's rename of 2026-12-11 19:48 UTC (his sixth title, `fix:` since 19:26 UTC); the commit that holds the removal, de57dc2, is `refactor: clean up the card slot props`, and the README lines go in 8462715, `docs:`. #174 to #177 each landed on `master` as one commit named by the PR title. Nothing about this removal is in #184 yet.

What a slot consumer gets from the removal, read not run: a documented prop, which has not worked, is gone along with its README lines. At run time the value goes from always `undefined` to absent. In types, `CatalogDataTableCourseCardSlotProps` and its deprecated alias, both exported from `src/index.ts`, lose the member, so a TypeScript site config written from the README example above no longer type-checks.

Against rpenido's sentence, "Since they were introduced in previous PRs in this chain, I removed them from the slot without a version bump": true of `PathwayCard`, the two pathway card slots and `CatalogDataTableResultCard`; not true of `CatalogDataTableCourseCardSlot`, where the chain renamed the slot and forwarded the prop and did not introduce it. The body's "No behavior change" holds at run time; neither the body nor the commit message (`refactor: clean up the card slot props`, no body) says a slot prop documented since Ulmo is removed.

The choices this leaves, each on its own:

1. Where the course card slot's removal lives. (a) Here, as it is. (b) Its own PR: it is four lines of `CatalogDataTableCourseCardSlot/index.tsx` and the five README lines, and the rest of de57dc2 stands without it, since `CatalogDataTableResultCard` (the stack's) can stop forwarding either way.
2. What happens to the prop. (a) Made to work: something has to render this slot with `isLoading`, as the home page's list does with `<HomeCourseCardSlot ... isLoading />`. `CourseCard` already renders the whole-card skeleton when it gets the prop; in the table no caller sets it, and the cards' one loading visual there is the card cap skeleton. So this needs a decision on when the table shows a whole card as loading. One route, a `SkeletonCardComponent` for `CardView` that renders this slot with `isLoading`, shows only while `DataTable`'s `isLoading` is on; that dependency is the only place the table's prop touches this. (b) Removed outright, as here. (c) Kept in `CatalogDataTableCourseCardSlotProps` as `@deprecated`, the way #174 kept the old type name, and removed later. (d) Left alone, documented and not working.
3. What is said about it: the description and the commit as they are, or naming the removal of a pre-existing slot prop.

Not looked into: Paragon versions other than `v23.18.2`, `v23.19.2` and `v23.23.0` (`package.json` allows `^23`); whether anything outside this repo uses the slot with `isLoading`; `HomeCourseCardSlot` beyond the one call that sets `isLoading`; the rest of 8462715, which by its stat also adds to the READMEs of two slots older than the stack (`HomeCourseCardSlot/README.md` +43, `HomeCoursesListSlot/README.md` +41).
