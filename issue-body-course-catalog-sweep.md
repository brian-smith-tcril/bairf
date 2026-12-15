> [!NOTE]
> This issue was written by Claude (Claude Code) and reviewed before posting.

**Goal:** "course catalog" is left in this repo only where a deprecated slot id or type carries it.

**Why:** the catalog page lists courses and pathways, and #174 renamed its data, slots and types from "course catalog" to "catalog". Some wording and names from before that are still on `master`, and #178 added four more lines. All of it is in the slot READMEs and in one directory name.

The directory that holds the data table slots is still `src/slots/CourseCatalogDataTableSlots`, while its own README is titled "Catalog Data Table Slots":

https://github.com/openedx/frontend-app-catalog/blob/cf1158c17f6a8636450b58b95c0a42e309950785/src/slots/CourseCatalogDataTableSlots/README.md?plain=1#L1-L4

The slot index heads the catalog page's slots "Course Catalog page":

https://github.com/openedx/frontend-app-catalog/blob/cf1158c17f6a8636450b58b95c0a42e309950785/src/slots/README.md?plain=1#L27

The pathway card README added in #178 says "Course catalog page" where the course card README beside it says "Catalog page":

https://github.com/openedx/frontend-app-catalog/blob/cf1158c17f6a8636450b58b95c0a42e309950785/src/slots/CourseCatalogDataTableSlots/CatalogDataTableCardViewSlot/CatalogDataTablePathwayCardSlot/README.md?plain=1#L21

https://github.com/openedx/frontend-app-catalog/blob/cf1158c17f6a8636450b58b95c0a42e309950785/src/slots/CourseCatalogDataTableSlots/CatalogDataTableCardViewSlot/CatalogDataTableCourseCardSlot/README.md?plain=1#L20

Follow-up from the review of #178.

<details>
<summary> Claude Plan </summary>

**Sweep the remaining "course catalog" wording and names.** Everything below is at cf1158c. Outside the lists, no tracked file contains "course catalog" in any case, with or without the space.

**Text in the READMEs of current slot ids**, 9 lines in 4 files:

- `src/slots/README.md` line 27, the heading "Course Catalog page".
- `CatalogDataTableCardViewSlot/CatalogDataTablePathwayCardSlot/README.md` lines 21, 29, 74 and 104: the description and three image alt texts, "Course catalog page data table pathway card". Added in #178.
- `CatalogDataTableCardViewSlot/README.md` lines 23 and 64: two image alt texts, "Course catalog page data table card view slot".
- `CatalogDataTableSlot/README.md` lines 26 and 67: two image alt texts, "Course catalog page data table slot".

The five READMEs #174 renamed already say "Catalog page" (016f943, "docs: drop remaining course catalog wording").

**Widget ids in the examples of current slot ids**, 9 lines in 5 files. They are example values a site would choose for itself, so nothing depends on them:

- `customCourseCatalogIntro` in `CatalogIntroSlot/README.md` (lines 80, 127).
- `customCourseCatalogSearchField` in `CatalogSearchFieldSlot/README.md` (lines 80, 153).
- `customCourseCatalogDataTableControlBar` in `CatalogDataTableControlBarSlot/README.md` (lines 79, 129).
- `customCourseCatalogDataTableTableFooter` in `CatalogDataTableTableFooterSlot/README.md` (line 74).
- `customCourseCatalogDataTableCourseCard` in `CatalogDataTableCardViewSlot/CatalogDataTableCourseCardSlot/README.md` (lines 88, 149).

The two READMEs rewritten in #175 use `customCatalogDataTable` and `customCatalogDataTableCardView`.

**The directory `src/slots/CourseCatalogDataTableSlots/`**, 42 files. The slot directories inside it all say `CatalogDataTable...` (`CatalogDataTableSlot`, `CatalogDataTableCardViewSlot` and so on); the parent does not. Its path appears in:

- `src/index.ts`, six type re-exports (lines 28, 31, 34, 37, 38, 50).
- `src/catalog/CatalogPage.tsx` line 13, the import of `CatalogDataTableSlot`.
- `src/slots/README.md`, nine lines of links.
- Four README examples that import a slot component through `@src/slots/CourseCatalogDataTableSlots/...`: `CatalogDataTableSlot/README.md`, `CatalogDataTableCardViewSlot/README.md` and the deprecated-id page beside each.

The package exports only `.` (`"exports": { ".": "./dist/index.js" }`), so the path is not importable from the published package. It is reachable through `@src/...` from a site config that lives in a clone of this repo, which is what those four examples show.

**The READMEs of the deprecated ids.** `CatalogIntroSlot/README.courseCatalogIntro.v1.md`, `CatalogDataTableSlot/README.courseCatalogDataTable.v1.md` and `CatalogDataTableCardViewSlot/README.courseCatalogDataTableCardView.v1.md` document ids that have "courseCatalog" in them. They hold 18 lines of "Course catalog" text (8, 6 and 4) and 6 `customCourseCatalog*` widget ids (2 each). Whether the sweep changes these pages or leaves them as the record of the old ids is not decided here.

**What keeps the name**, as deprecated API tracked in #184:

- The seven slot ids `org.openedx.frontend.slot.catalog.courseCatalog{Intro,SearchField,DataTable,DataTableCardView,DataTableControlBar,DataTableTableFooter,DataTableCourseCard}.v1`, as a wrapped slot or in `idAliases`.
- The six exported types `CourseCatalog{Intro,SearchField,DataTable,DataTableControlBar,DataTableCardView,DataTableCourseCard}SlotProps`.
- The three file names `README.courseCatalog*.v1.md`, each named after the id it documents.
- The doc comment on `CourseListSearchResponse` in `src/data/catalog-search/types.ts` and `CourseCatalogDataTableSlots/__tests__/slotContracts.test.tsx`, which name the deprecated ids.

</details>
