# Review: openedx/frontend-app-catalog#178 — fix: clean up the card slot props and add docs for Pathways slots [FC-0137]

https://github.com/openedx/frontend-app-catalog/pull/178

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

Last of the five PRs split out of openedx/frontend-app-catalog#169 (rpenido, open-craft fork; his closing comment there lists #174, #175, #176, #177, #178), against `master`, and the base of navinkarkera's drafts #179 → #180 → #181 → #182. #174 to #177 are merged (reviews archived). Two commits on the merge base f728269054 (#183): de57dc2 `refactor: clean up the card slot props` (8 files, +64/-114) and 8462715 `docs: document pathway card slots` (17 files, +416/-5, ten of them screenshots). The body: new READMEs and screenshots for `HomePathwayCardSlot` and `CatalogDataTablePathwayCardSlot`; README updates for the card view, catalog course card, home course card and home courses list slots; and code that removes `isLoading` from `PathwayCard` and three card slots, derives the pathway slot props and `PathwayCardProps` from one shape built on `PathwayData`, and removes "the dead pass-through in the catalog card view. No behavior change." It discloses Claude Haiku 5.5 for the split and the description.

rpenido's comment to Brian, 2026-12-11 18:14 UTC (https://github.com/openedx/frontend-app-catalog/pull/178#issuecomment-7630269033): "This is the next one in the stack", then "It was originally a docs-only PR, but I found some issues and fixed them here", the two issues being that `isLoading` is not used in `PathwayCard` and that `CatalogDataTableCourseCardSlot` never renders with `isLoading: true`, then "Since they were introduced in previous PRs in this chain, I removed them from the slot without a version bump. Let me know if you think it is an issue."

Entry 1, the `isLoading` removal, is decided and not raised again: Brian answered rpenido on the PR himself on 2026-12-14 21:41 UTC (https://github.com/openedx/frontend-app-catalog/pull/178#issuecomment-7714823857): ok to remove, as a `fix:`, tracked in #184.

Reviewed. Brian submitted a comment review on 2026-12-15 04:58 UTC, https://github.com/openedx/frontend-app-catalog/pull/178#pullrequestreview-6344607447, at head 84627152ac: his own summary (verbatim in `review-178-comments.md`) and five inline comments drafted by Claude, which he read in chat and then on GitHub as a pending review before submitting. It is not an approval and requests no change; no comment is marked blocking. The five:

- Entry 3: the new-id card view example could render the exported `CatalogDataTableResultCard` (today it does not type check and hands pathway rows to the course card slot). The deprecated page's example gets a note that it has a type error for anyone who copies it, with the fix left open.
- Entry 4: "renders its own skeletons" in the data table pathway README and in the doc comment on `CatalogDataTableResultCard`, each with a suggestion. The home page sentence is not raised (settled: it is true).
- Entry 5: eight of the ten new screenshots predate #176.

The summary also says in public that Brian will make two follow-up issues: a sweep for "course catalog" wording (entry 6) and the README examples that replace the app's slot operations (entry 7). Neither is drafted; issue drafting is gated on his word, and entry 7's unchecked point (what frontend-base's docs say) comes before its draft.

What the review rests on: Claude's read of both commits whole, the seven changed READMEs and the ten screenshots at 84627152ac; `npm run lint` (0 errors), `npm run build` (exit 0) and `npm run test` (46 suites, 462 tests, all pass) in the code worktree; scripted compile checks of the README examples and of each fix the comments name (entry 3). Brian read the findings and the comments, not the diff. Nothing was rendered in a browser. No dealbreaker was found in what the PR changes (entry 2).

rpenido pushed on 2026-12-15 and asked for another pass (the GitHub paragraph below). To read at the new head, none of it read yet:

- Entry 3's two threads and entry 5's against 11a313e: the two README hunks and the ten replaced screenshots. Entry 4 needs no read: f79ae55's diff equals the two suggestions.
- The card view README's line 96 ("renders each course through the standard course card slot"), which stops describing the example if it takes `CatalogDataTableResultCard`; left out of the comment on purpose.
- Whether the eight screenshots were recaptured, and whether the customized ones show a header link (entry 7).
- From entry 1: de57dc2 is `refactor:` under a `fix:` PR title (#174 to #177 each landed on `master` as one commit named by the PR title), and #184 has no entry for the removal yet (its one comment is of 2026-11-17).
- Not raised and not in this PR's diff: `CatalogDataTableSlot/README.md` line 165 passes `CardComponent={CatalogDataTableCourseCardSlot}` over the mixed results (entry 3). It belongs to neither follow-up issue yet.

GitHub at 2026-12-15 19:36 UTC, with a fetch of the PR head into the hub (no sync: the code worktree is at 84627152ac, clean; of the new commits only f79ae55's diff is read, 11a313e is read as its message and file list): head c1402907fb, three commits on 84627152ac, which is an ancestor of it.

- f79ae55 `docs: fixes from review` (16:17 UTC; 2 files, +2/-3; co-authored by Brian, so committed from the two suggestions on GitHub). Its diff equals entry 4's two suggestions. rpenido replied "Fixed:" with the commit link on both threads at 16:41 UTC (https://github.com/openedx/frontend-app-catalog/pull/178#discussion_r4933071253, https://github.com/openedx/frontend-app-catalog/pull/178#discussion_r4933072968) and resolved both.
- 11a313e `fix: address the card slot docs review comments` (committed 16:36 UTC; 12 files, +16/-8): `README.courseCatalogDataTableCardView.v1.md` +10/-2, the card view `README.md` +6/-6, and all ten screenshots replaced, the two `screenshot_custom_with_props.png` included. GitHub records one force-push, 17c8bc6 → 11a313e at 17:02 UTC (17c8bc6 is not in the hub). His replies, all at 16:44 UTC: "Fixed in: 11a313e" on entry 3's two threads (https://github.com/openedx/frontend-app-catalog/pull/178#discussion_r4933130181, https://github.com/openedx/frontend-app-catalog/pull/178#discussion_r4933126494) and "Good catch! Fixed in: 11a313e" on entry 5's (https://github.com/openedx/frontend-app-catalog/pull/178#discussion_r4933120908). Those three threads are unresolved, his reply the last word on each; entry 3's two are outdated.
- c140290, a merge of `master` at 8833b89bb6 (17:12 UTC), which brings #191's `setup-node` bump and nothing else.

His comment at 17:13 UTC (https://github.com/openedx/frontend-app-catalog/pull/178#issuecomment-7743322077): "Thanks for the review @brian-smith-tcril! It is ready for another pass!" Brian's review is not re-requested through GitHub; review requested of kdmccormick. All six checks pass on the head, mergeable (`git merge-tree origin/master c1402907fb` has no conflict), merge state behind (`master` is 7c21f713d2: two `build:` commits of 2026-12-15 on `watch:build` past 8833b89bb6, touching no file of the PR), review decision empty, labels "FC" and "open-source-contribution", 25 files, +494/-126 against `master`. The PR title is unchanged. #184 is unchanged (its one comment is of 2026-11-17).

Waiting on Brian: `bin/review sync`, the read of f79ae55..11a313e against entries 3 and 5 (the list above) and what to do with the three open threads; and the word to start either follow-up issue. Waiting on rpenido: nothing.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-14 | f728269054 | 84627152ac | effort opened; Claude's read, Brian has not read it, for entry 1 only: the PR body and comments; de57dc2 whole (8 files); of 8462715 the stat and the hunks in `CatalogDataTableCourseCardSlot/README.md`, `README.courseCatalogDataTableCardView.v1.md` and the card view `README.md`; `git log --follow`, `git blame -C` and `git log -S` at the base f728269 for the eight files, and `git tag --contains` for the commits they name, in a regular clone of openedx/frontend-app-catalog; the slot and its README at `release/ulmo.1`; `src/catalog/CatalogPage.tsx` lines 66 to 140 and `CatalogDataTableSlot/index.tsx` lines 76 to 110 at the head; openedx/paragon `src/DataTable/CardView.jsx` whole and the `isLoading` lines of `src/DataTable/index.jsx` at `v23.23.0`. The rest of 8462715 not read, not run, suite not run | none from this read; entry 1 then went to rpenido as Brian's own PR comment of 21:41 UTC |
| 2026-12-14 | f728269054 | 84627152ac | first review pass, Claude's read, Brian has not read the diff: both commits whole (de57dc2, 8 files; 8462715, 17 files, ten of them screenshots, each looked at); the seven changed READMEs whole at the head; `src/generic/pathway-card`, the three card slots and the card view slot, `CatalogList.tsx`, `src/index.ts`, `src/app.ts`, `src/slots.tsx`, `src/widgets/CatalogHeader/app.tsx`, `src/routes.tsx`, `src/constants.ts` at the head; the archived records of #174 to #177 for what is settled; run in the code worktree after `npm ci`: `npm run lint`, `npm run build`, `npm run test`, and the scripted compile check of the 20 README example blocks; image-cap color sampled in the ten screenshots. Not rendered in a browser; openedx/openedx-platform#39205 and frontend-base's docs not read | comments: no dealbreaker found; Brian's comment review of 2026-12-15 04:58 UTC (https://github.com/openedx/frontend-app-catalog/pull/178#pullrequestreview-6344607447) with five inline comments drafted by Claude (entries 3 to 5); entries 6 and 7 go to follow-up issues |
| 2026-12-15 | 8833b89bb6 | c1402907fb | | |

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

### 2. Beyond `isLoading`, does de57dc2 change what the pathway card and its slots do, and do the tests keep up?

Status: resolved, no comment (Claude's read, 2026-12-14; it rests on decisions made on #174, #175 and #176, listed so they are not raised again)
Rests on: de57dc2 whole at 84627152ac; at the head `src/generic/pathway-card/{index.tsx,types.ts,PathwayCard.test.tsx}`, `src/slots/HomePathwayCardSlot/index.tsx`, `CatalogDataTableCardViewSlot/{index.tsx,index.test.tsx}`, `CatalogDataTableCardViewSlot/CatalogDataTablePathwayCardSlot/index.tsx`, `src/home/components/catalog-list/CatalogList.tsx`; the archived records `review-175.md` entry 10, `review-174.md` entry 13, `review-176.md` entries 1 and 6, `review-177.md` entries 1 and 2; `npm run lint`, `npm run build` and `npm run test` at the head

- The required fields. `PathwayData` has had `org`, `itemCount`, `content` and the four `category*` fields required since #175: Brian's comment there asked for `category` and `categoryLabel` (Decided, 2026-11-06), rpenido made the color pair required too, and that was settled on #174 (its entry 13). de57dc2 carries the same optionality to `PathwayCardProps` and to both slot props types. It is what two unraised notes of the #176 record (entry 6) pointed at: the same interface declared three times, and `(categoryLabel || '').trim()` guarding a field the type and ADR 0003 make required.
- The three dropped guards (`pathwayId ?` in front of `resolveRouteByRole`, `(categoryLabel || '')`, `itemCount !== undefined`) each guarded a value the props type now excludes. Both callers hand the slots a `Pathway` row (`CatalogList.tsx` line 99, and the `pathway` case of `CatalogDataTableResultCard`), and `original` is required on both slots now. At run time `categoryLabel.trim()` throws for a pathway row that has no `category_label`. ADR 0003 makes the field required and fails the response on a slug the registry does not know; the backend (openedx/openedx-platform#39205) was not read. On a real site at this head no pathway row arrives at all: the app still posts to the legacy `course_list_search` URL (#177 record, entry 1).
- Tests, old against new, in `PathwayCard.test.tsx`. Removed: `renders as a div without a pathway id` (a `pathwayId` the type no longer allows; the `div` rendering is still asserted by `does not look clickable when the pathway detail route is missing`, lines 46 to 54) and `renders skeletons while loading` (the removed prop). Reworded: `does not render a badge when the category label is empty` now passes `categoryLabel=""` over a fixture that has all four category values, and asserts the same thing as before, no `.badge`. In the card view's `index.test.tsx`, `renders the course card slot when there is no result` renders `CatalogDataTableResultCard` with no props where it passed `isLoading: true`. Each title matches its assertion.
- The slot props types are now aliases. `HomePathwayCardSlotProps` and `CatalogDataTablePathwayCardSlotProps` are `PathwayCardProps`, the card component's own props type (the doc comment on it says so: "so the card and the two slot contracts stay in sync"). What a later change gets from that: a prop added to `PathwayCard` is added to both exported slot types by the same edit; a required one fails to compile in the two slots until they pass it, an optional one compiles without either slot passing it. The course card slots keep their own interfaces beside `CourseCardProps`. A fact for Brian; not raised.
- Where the changed types have shipped: `v1.0.0-alpha.8` to `.10` only (entry 1's first table). Not released (Brian, 2026-12-11, on #183: "we haven't shipped a non-alpha 1.0 yet so there's no released version to break"), so the optional-to-required change is not raised.
- Small, parked. `CatalogDataTableResultCardProps.original` stays optional and the reworded test covers the case with no `original`; Paragon's `CardView` renders `<CardComponent {...row} />` for each row (entry 1), so the table does not produce that case. `CatalogDataTableCourseCardSlot` keeps `original?: Course`, as before this PR.
- Run at the head: `npm run lint` exits 0 with one warning, `@stylistic/member-delimiter-style` at `src/slots/CourseCatalogDataTableSlots/__tests__/slotContracts.test.tsx` line 15, a file this diff does not touch; `npm run build` exits 0; `npm run test`: 46 suites, 462 tests, all pass.
- The body's "No behavior change": for `isLoading`, entry 1. For the rest it holds for every value the types allow.

### 3. Do the README examples compile against the code at the head?

Status: posted, two comments in Brian's comment review 6344607447 (added pending 2026-12-15 04:45 UTC on his word, submitted by him 2026-12-15 04:58 UTC): https://github.com/openedx/frontend-app-catalog/pull/178#discussion_r4924407172 (`review-178-comments.md` section 1, the new-id page's example, fix (c)) and https://github.com/openedx/frontend-app-catalog/pull/178#discussion_r4924407842 (section 2, the deprecated page's example: the type error noted, the fix left open)
Rests on: at 84627152ac the seven READMEs named in the table, `src/data/catalog-search/types.ts`, `src/generic/course-card/types.ts`, `CatalogDataTableCardViewSlot/CatalogDataTableCourseCardSlot/index.tsx`, `src/index.ts`, `src/constants.ts`, `src/routes.tsx`, `src/generic/course-card/utils.ts`, `src/utils.ts`; `readme-check/extract-examples.mjs` in this worktree and `npm run build` in the code worktree (`@openedx/frontend-base` 2.0.0-alpha.15, `@openedx/paragon` 23.23.0, `react-router-dom` 6.30.3); `git diff f728269054 84627152ac` over the type files; `git blame` of `CatalogDataTableCardViewSlot/README.md` lines 109 to 118; the archived `review-175.md` (its State and entry 14, defect 4); for fix (c), `CatalogDataTableCardViewSlot/index.tsx` and `index.test.tsx`, `src/slots/CourseCatalogDataTableSlots/index.tsx`, `CatalogDataTableSlot/index.tsx` line 34, `CatalogDataTableSlot/README.md` lines 100 to 172, `toCourseResponse` in `src/data/catalog-search/utils.ts`, and a second `npm run build` over the two card view pages with the swap applied to copies

Method, scripted: nobody pasted an example into a running site. Each ```` ```diff ```` block of the seven READMEs this PR adds or edits was turned into a module (` ` and `+` lines kept, `-` lines dropped; the `// ...` placeholder filled with the required `SiteConfig` fields of `site.config.dev.tsx`; `./src` imported as `@src/index`; the style import dropped) under an untracked `src/readme-check/`, and type-checked by the repo's `npm run build`. 20 blocks; the files were deleted afterwards and the code worktree is clean. How to rerun: this worktree's README.

| README | Blocks | Result |
|---|---|---|
| `HomePathwayCardSlot/README.md` (new) | layout replace, element replace, props component | all three compile |
| `CatalogDataTablePathwayCardSlot/README.md` (new) | the same three | all three compile |
| `HomeCourseCardSlot/README.md` | the new layout replace, and the two older blocks | all three compile |
| `HomeCoursesListSlot/README.md` | the new layout replace, and the older block | both compile |
| `CatalogDataTableCourseCardSlot/README.md` | three; this PR removes two `isLoading` lines from the props one | all three compile |
| `CatalogDataTableCardViewSlot/README.md` | three; this PR removes `isLoading={false}` from the props one | the props block fails |
| `CatalogDataTableCardViewSlot/README.courseCatalogDataTableCardView.v1.md` | three; the same one-line removal | the props block fails |

So what the eight blocks this PR adds claim holds in types: the two slot ids, `LayoutOperationTypes.REPLACE` with `useWidgets`, `WidgetOperationTypes.REPLACE` on `defaultContent`, the two exported props types, `resolveRouteByRole` and `useIntl` from `@openedx/frontend-base`, and `<Card as={pathwayUrl ? Link : 'div'} to={pathwayUrl}>`.

Failure 1, the new-id page, `CatalogDataTableCardViewSlot/README.md` lines 109 to 121 (`original={course}` is line 116):

```
error TS2322: Type 'CatalogSearchResult' is not assignable to type 'Course | undefined'.
  Type 'Pathway' is not assignable to type 'Course'.
    Types of property 'type' are incompatible.
      Type '"pathway"' is not assignable to type '"course"'.
```

- `customCardView` takes `CatalogDataTableCardViewSlotProps`, maps `displayData.results` (`(Course | Pathway)[]`) and renders `<CatalogDataTableCourseCardSlot original={course} />` for each. Run as written past the type error, a pathway row is drawn by the course card slot.
- Pre-existing, not from this change: the props type became the mixed one in #175 (`git blame`: line 109 is adb7edf, #175), and none of `Course`, `CatalogSearchResult` or the slot's `original?: Course` is changed by this diff. The #175 record read it from the types without compiling (its entry 14, defect 4); this is the compiler saying the same.
- It was raised once and left on purpose. Brian's suggestion on #175, https://github.com/openedx/frontend-app-catalog/pull/175#discussion_r4755812142, a `filter` on `type === 'course'`, marked optional: "if you'd rather leave it and wait until we have a slot that can handle pathways here that works for me". rpenido left it; #188 did not carry it.
- Why it comes due here. The slot that can handle pathways, `catalogDataTablePathwayCard.v1`, landed in #177. This PR edits this example (removes line `isLoading={false}`), adds at line 17 "Each result is dispatched to the card slot for its type: pathway results go to `catalogDataTablePathwayCard` and everything else to `catalogDataTableCourseCard`", and its body says it updates the card view README "so the documented props, examples and result dispatch match the code". The example under that sentence still sends every result to the course card slot, and line 96 still says it "renders each course through the standard course card slot".
- Fix size, three ways.
  - (a) The `filter` from the #175 thread: one line, and the example then shows courses only. Not compiled here.
  - (b) The dispatch the new sentence describes, written out in the example: import `CatalogDataTablePathwayCardSlot` beside the course one and pick by `result.type`; about six changed lines, one import and the sentence at line 96. Not compiled here.
  - (c) Brian's, 2026-12-14: render the dispatcher the default content already passes to `CardView`, `CatalogDataTableResultCard`, a named export of `CatalogDataTableCardViewSlot/index.tsx` (line 64; line 66 on `master`). Two changed lines in the block (the import at line 105 and the element name at line 114), five if `course` is renamed to `result`, and the sentence at line 96. Compiled here by the same method: with `import { CatalogDataTableResultCard } from '@src/slots/CourseCatalogDataTableSlots/CatalogDataTableCardViewSlot';` and `<CatalogDataTableResultCard key={result.id} original={result} />` the block type-checks, since `original?: CatalogSearchResult` is the row type of `displayData.results`. A pathway row then goes to the pathway card slot, which is what line 17 says.
- What (c) leans on. `CatalogDataTableResultCard` has one importer at this head, its test (`index.test.tsx` line 7). It is not in `src/index.ts` and not in the `src/slots/CourseCatalogDataTableSlots/index.tsx` barrel, which exports both card slots; its props interface `CatalogDataTableResultCardProps` is not exported. The example's import today is of the same kind: `CatalogDataTableCourseCardSlot` by its `@src/slots/...` path, also not in `src/index.ts`. Naming the dispatcher in a README is what would make an operator's site config import it.
- Seen while checking (c), outside this diff: the props examples in `CatalogDataTableSlot/README.md` (line 165) and `CatalogDataTableSlot/README.courseCatalogDataTable.v1.md` (line 164) pass `CardComponent={CatalogDataTableCourseCardSlot}` to their own `CardView`. On the new-id page `data={displayData?.results}` is the mixed `CatalogSearchResponse` (`CatalogDataTableSlot/index.tsx` line 34), so that example draws a pathway row with the course card slot too; the swap there would be `CardComponent={CatalogDataTableResultCard}`, what the card view's default content passes (`index.tsx` line 55). Neither file is in this PR's diff and neither was compiled.

Failure 2, the deprecated page, `README.courseCatalogDataTableCardView.v1.md` lines 106 to 118 (`original={course}` is line 113):

```
error TS2322: Type '{ id: string; index: string; type: string; title: string; data: { ... }; }' is not assignable to type 'Course'.
  Types of property 'type' are incompatible.
    Type 'string' is not assignable to type '"course"'.
```

- The deprecated id's `displayData` is `CourseListSearchResponse`, whose rows have `type: string`; `Course.type` is `'course'`. Both are from #175 and neither file is in this diff, so pre-existing; this PR removes the neighboring `isLoading={false}` line and nothing else on the page. At run time the rows are the `Course` objects `toCourseResponse` keeps, so the mismatch is in the types only.
- Fix size: not in the example alone without a cast; the row type in `CourseListSearchResponse` would have to say `type: 'course'` (one line in `src/data/catalog-search/types.ts`). A deprecated page; Brian's own #188 fixed its line 10.
- Both fixes checked in types, 2026-12-14, with one untracked module under `src/readme-check/` and `npm run build` (deleted after; `types.ts` itself was not edited). Three assignments to the course card slot's `original` prop type: the row as declared fails with the error above (the control); the row as `Omit<Row, 'type'> & { type: 'course' }` assigns cleanly, so `type` is the only mismatched property and the one-line change is enough; `row as Course` compiles, so a cast in the example alone is possible.
- What an example-only cast would need: a name for `Course`. `Course` is not exported from `src/index.ts`, and the slot component's own props are an inline `{ original?: Course }` (`CatalogDataTableCourseCardSlot/index.tsx` lines 19 to 23); the exported `CatalogDataTableCourseCardSlotProps` is the widget-facing set (`courseId`, `courseOrg` and so on) and has no `original`. So the example would deep-import `Course` from `@src/generic/course-card/types`, or spell `ComponentProps<typeof CatalogDataTableCourseCardSlot>['original']`.
- A filter in the example, checked the same way (TypeScript 5.9.3): a plain `.filter((course) => course.type === 'course')` still fails with the same TS2322, since it does not narrow `type: string`; a guard `course is Course` fails with `TS2677: A type predicate's type must be assignable to its parameter's type` (`title` is missing in `Course`); a guard `course is Row & { type: 'course' }`, with `Row` the deprecated row type, compiles.
- Decided (Brian, 2026-12-14): the deprecated example keeps `CatalogDataTableCourseCardSlot` directly, and it still gets a comment that only notes the type error for someone who copies it, with changing the example ("a cast or a filter or something") left as an open option and no fix suggested.
- The error is between two types, not in the example's wording: any typed site config on the deprecated id that hands a row to `CatalogDataTableCourseCardSlot` gets it, whatever the README shows. The type change touches code that builds a `CourseListSearchResponse` by hand with a wider `type`; code that reads rows is unaffected.
- Where the type error would show: the root `tsconfig.json` includes `site.config.*.tsx`, so an editor reports it; `npm run build` uses `tsconfig.build.json`, which covers `src` only. Whether `openedx dev` or a site build type-checks a site config was not checked. The row's `type: string` dates from #31 (5356743), before pathways; `Course.type` became `'course'` in #175.
- (c) above does not fix this one. Compiled with the same swap, the block fails against the union instead: `Type '{ id: string; index: string; type: string; ... }' is not assignable to type 'CatalogSearchResult | undefined'`, ending `Type 'string' is not assignable to type '"pathway"'`. The deprecated id's rows are courses only (`toCourseResponse` drops the pathway rows), so the course card slot is the component that fits there.

Checked by reading, and fine:

- The slot ids in the four READMEs are the `id` each component passes to `Slot`.
- Both new props lists match `PathwayCardProps` member for member, eleven props, optional where the type is optional.
- `HomePathwayCardSlotProps` and `CatalogDataTablePathwayCardSlotProps` are exported from `src/index.ts` (lines 8 and 38).
- The role string in the two props examples is `pathwayDetailRole` (`src/constants.ts` line 5). No route has that role at this head (`src/routes.tsx`), and both READMEs say so: "renders without a link until the pathway detail page registers that role".
- The examples' date expression is what the default card does: `getStartDateDisplay` returns `advertisedStart`, else `formatDate`, which is `intl.formatDate` with `DATE_FORMAT_OPTIONS`, the same three options the examples spell out. That is the body's "format dates like the default cards".
- The two dispatch sentences (card view line 17, `HomeCoursesListSlot/README.md` lines 9 to 11) match `CatalogDataTableResultCard` and `CatalogList.tsx` lines 96 to 104.
- `src/slots/README.md` already links both new READMEs' directories (lines 22 and 38, from #176 and #177); Brian decided on #176 (2026-12-08) that the READMEs themselves wait for this PR.

### 4. Are the new "renders its own skeletons" sentences true?

Status: posted, two comments in Brian's comment review 6344607447 (added pending 2026-12-15 04:46 UTC on his word, submitted by him 2026-12-15 04:58 UTC): https://github.com/openedx/frontend-app-catalog/pull/178#discussion_r4924408407 (`review-178-comments.md` section 3, the data table pathway README) and https://github.com/openedx/frontend-app-catalog/pull/178#discussion_r4924409016 (section 4, the doc comment). Decided (Brian, 2026-12-14): raise the catalog page pair on this PR, "as part of the 'we don't pass isLoading so let's not pretend we do' thing". Decided (Brian, 2026-12-14): the home page bullet is not raised; a comment was drafted and dropped: "it feels like it's opening a can of worms we don't need to touch in this PR". Settled, not to be raised again on this PR: the home page does render skeleton cards while loading (`CatalogList.tsx` lines 47 to 58, each a `<HomeCourseCardSlot isLoading />` whose default content is `<CourseCard isLoading />`), so the README sentence is true as written
Rests on: `CatalogDataTablePathwayCardSlot/README.md` line 23, `HomePathwayCardSlot/README.md` line 23, `HomeCourseCardSlot/README.md` line 20, `CatalogDataTableCardViewSlot/index.tsx` lines 26 to 31, `src/home/components/catalog-list/CatalogList.tsx` lines 47 to 59 at 84627152ac; entry 1

All three sentences and the comment are from this change.

- The catalog table. `CatalogDataTablePathwayCardSlot/README.md` line 23: "The data table card view renders its own skeletons while loading, so this slot only mounts for loaded results." The second half holds. The first half does not describe this page: entry 1 found that `DataTable` is given no `isLoading` at any ref, so `CardView`'s skeleton branch is not reached; the first load is the page's `<Loading />` spinner and a refetch keeps the previous cards. Brian's comment on this PR says the same in public: "the closest thing to a loading state we have for course cards is the image cap loading state". It is the same word rpenido's comment was off by ("because the Catalog page renders its own skeletons", entry 1).
- The same clause in code: the doc comment on `CatalogDataTableResultCard` gains "CardView renders its own skeletons while loading and never passes an isLoading prop here." True of Paragon's `CardView` as a component; in this app the first half never happens. Decided (Brian, 2026-12-15): the second half goes too. A comment that says `CardView` never passes an `isLoading` prop "feels strange with this PR removing isLoading as a slot prop"; the pending comment's suggestion restores the doc comment as it was before this PR.
- The home page. `HomePathwayCardSlot/README.md` line 23: "The Home page renders its own skeleton cards while loading, so this slot only mounts for loaded results." The skeleton cards are `<HomeCourseCardSlot isLoading />`, one per placeholder (`CatalogList.tsx` line 53), so they belong to the home course card slot and a widget there draws them. The sentence this PR adds to `HomeCourseCardSlot/README.md` (line 20) says exactly that; the pathway README's "its own" does not.
- Fix size: one clause in each of the two READMEs and the comment.

### 5. Do the new screenshots show the app at this head?

Status: posted, in Brian's comment review 6344607447 (added pending 2026-12-15 04:46 UTC on his word, submitted by him 2026-12-15 04:58 UTC): https://github.com/openedx/frontend-app-catalog/pull/178#discussion_r4924409550 (`review-178-comments.md` section 5). Decided (Brian, 2026-12-14): "worth bringing up here". Measured from the PNG files, three of them also looked at; nothing rendered here
Rests on: the ten PNGs 8462715 adds; `src/assets/images/placeholder-image.svg` at 84627152ac and `src/assets/images/no-course-image.svg` at 73d4028^; `src/generic/course-card/index.tsx` lines 56 to 59; `src/widgets/CatalogHeader/messages.js`; `magick ... -format '%[hex:p{x,y}]'` at a point inside the first course card's image cap; the archived `review-176.md` entry 12

8462715 adds ten screenshots (the State of this record said eight until this pass): four each for the two pathway slots, and `screenshot_custom_wrap.png` for `HomeCourseCardSlot` and `HomeCoursesListSlot`.

- The pathway cards in them match their examples: the default cards with the "Bootcamp" and "Tutorial" badges, the dashed red border around each pathway card, the "🛤️" in place of each, and the custom card (title, org badge, "12 courses", "Starts: Jul 1, 2026").
- Eight of the ten were captured before #176's placeholder change. The image cap of the course cards samples `#E1DDDB` in both `screenshot_default.png`, all four `screenshot_custom_wrap.png` and both `screenshot_custom_simple.png`; that is the fill of `no-course-image.svg` before cecded54ed (#176). At the head the placeholder is `placeholder-image.svg` with fill `#F8F7F6`, and the two `screenshot_custom_with_props.png` sample `#F8F7F6`. In the eight, the "Course" badge (`bg-light-500`, which computes to `#E1DDDB`) has no visible background: the state Brian's #176 comment was about, and that cecded54ed changed before #176 merged.
- The two `screenshot_default.png` show the anonymous header link as "Explore courses"; at the head the message is "Explore" (a0a8ae6, #177). The eight customized shots show no header link at all (entry 7).
- For scale: the sibling slots' screenshots date from #137 (2026-07-21) and predate the badges altogether.
- Fix size: eight recaptures, or none if stale course cards around the pathway cards are acceptable in a pathway slot's docs.

### 6. Small things in the new READMEs

Status: not raised on this PR. Decided (Brian, 2026-12-14): the "Course catalog" wording (first bullet) goes to a follow-up issue, "something like a 'final course catalog terminology sweep' because we still have directory names using it too". His review summary of 2026-12-15 04:58 UTC says so in public: "It also found a couple places where \"course catalog\" is being used. I'll make a follow-up issue to do a sweep for those to keep this PR more focused." No issue is drafted; issue drafting is gated on his word. The open #190 (his, from the review of #177) covers four user-facing messages that say "course" where results include pathways, not the "Course catalog" naming in docs and directory names. The other four bullets stay parked
Rests on: the files named in each bullet at 84627152ac; `gh issue list` and #190's body, read 2026-12-14

All from this change.

- `CatalogDataTablePathwayCardSlot/README.md` says "Course catalog page" four times (the description on line 21 and the alt texts on lines 29, 74 and 104). Its sibling `CatalogDataTableCourseCardSlot/README.md` says "Catalog page", after 016f9435f on #174 ("docs: drop remaining course catalog wording"), which applied the patch from Brian's review body there. `HomePathwayCardSlot/README.md` has none.
- "The diff below is against this app's `site.config.dev.tsx`." is on two of the three blocks of `HomePathwayCardSlot/README.md` and on none in the data table one. Each matches its own sibling README.
- The props examples print `{itemCount} courses`, so a pathway of one reads "1 courses"; the default card pluralizes.
- Widget ids: `customDataTablePathwayCard` against the sibling's `customCourseCatalogDataTableCourseCard`.
- The body does not say that two READMEs of slots older than the stack (`HomeCourseCardSlot`, `HomeCoursesListSlot`) each gain a "Wrapped with a red border" example and screenshot; it says they are updated "so the documented props, examples and result dispatch match the code".

### 7. Every README example replaces the app's own slot operations

Status: not raised on this PR. Decided (Brian, 2026-12-14): a follow-up issue, "since it's reaching well beyond this PR". His review summary of 2026-12-15 04:58 UTC says so in public: "It also found a preexisting issue with slot README examples replacing the app's slot operations. I'll make a follow-up issue for that one too." No issue is drafted; issue drafting is gated on his word, and the unchecked point below (what frontend-base's docs say) comes before a draft. No open issue covers it: #135 is about one legacy README example whose props never reached the plugin. Pre-existing and repo-wide; read from the code, not rendered
Rests on: `src/app.ts`, `src/slots.tsx`, `src/widgets/CatalogHeader/app.tsx`, `site.config.dev.tsx` at 84627152ac; `git grep -e '\.\.\.catalogApp,'` over `src/slots` at f728269054 and at the head; `git log --diff-filter=A` for `src/slots.tsx`; the ten new screenshots and `src/slots/HomeCourseCardSlot/images/screenshot_custom_simple.png`

- `catalogApp` has slot operations of its own. `src/app.ts` sets `slots` from `src/slots.tsx`, which is `catalogHeaderApp.slots`: four header links (`headerLinkCourses.v1`, `headerLinkPrograms.v1`, `headerLinkDiscover.v1`, `headerLinkExploreCourses.v1`) and `helpButtonSlotOperation`.
- Every example in `src/slots` is written as `{ ...catalogApp, slots: [ <the example's operation> ] }`: 84 blocks in 31 READMEs at the head, and in all 84 the line after `...catalogApp,` is `slots: [`. A `slots` key after the spread replaces the app's array, so a site config written from any example loses those five operations.
- Pre-existing: 76 blocks in 29 READMEs at the base, and the app has had its own `slots` since 5e4948f (#137, 2026-07-21), the commit that added `src/slots.tsx` and wrote the examples in this form. This PR adds eight more blocks in the same form (three in each new README, and the two "Wrapped with a red border" blocks).
- The screenshots agree, as far as they go: the two new `screenshot_default.png` show a header link and the eight new customized shots show none; the #137 shot `HomeCourseCardSlot/images/screenshot_custom_simple.png` shows none either.
- Not checked: what frontend-base's docs say about where an operator's slot operations go (an entry of its own in `apps`, or the app's entry), and no page was rendered here with and without the override.
- Fix size if it is taken up: the same one-line change in all 84 blocks (keep `catalogApp.slots` in the array, or move the operation to a separate `apps` entry), which is wide and not this PR's.
