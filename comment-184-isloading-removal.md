> [!NOTE]
> This comment was written by Claude (Claude Code) and reviewed before posting.

Removal from #178 (cf1158c, first released in `v1.0.0-alpha.11`). This one is a removal and not a deprecation: there is no version where the prop is marked deprecated and still present.

**Slot prop**

| Removed | Slot | Exported types that lose the member |
|---|---|---|
| `isLoading` | `org.openedx.frontend.slot.catalog.catalogDataTableCourseCard.v1` and its alias `courseCatalogDataTableCourseCard.v1` | `CatalogDataTableCourseCardSlotProps`, `CourseCatalogDataTableCourseCardSlotProps` |

- The slot has had the prop since it was added in #63. At `release/ulmo.1`, under the legacy id `org.openedx.frontend.catalog.course_catalog_page.data_table.course_card`, its README says "`isLoading` - Boolean. Indicates whether the course card is currently in a loading state."
- No version of the catalog page has set it. The data table's card view hands each card its row and nothing else, so a plugin has received `undefined` on every render.
- What changes for a site: a config typed with `CatalogDataTableCourseCardSlotProps` that reads `isLoading`, as the README example did, no longer type checks. At run time the value goes from always `undefined` to absent.
- There is no replacement prop. `HomeCourseCardSlot` keeps its `isLoading`, which the home page's loading grid sets.

#178 also removed `isLoading` from two slots that have shipped only in this alpha series: `homePathwayCard.v1` (added in #176, `v1.0.0-alpha.8`) and `catalogDataTablePathwayCard.v1` (added in #177, `v1.0.0-alpha.9`).
