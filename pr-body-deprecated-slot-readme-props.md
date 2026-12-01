## Summary

Follow-up to #175. The pages documenting the deprecated `courseCatalogDataTable.v1` and `courseCatalogDataTableCardView.v1` slot ids list `displayData` as a `CatalogSearchResponse`. Those ids are passed a course-only `CourseListSearchResponse` (`CatalogDataTableSlot/index.tsx` and `CatalogDataTableCardViewSlot/index.tsx`), so the Slot Props line in each page now says that. **Documentation only.**

These are the two suggestions from the #175 review that were not applied before it merged: https://github.com/openedx/frontend-app-catalog/pull/175#discussion_r4755684692 and https://github.com/openedx/frontend-app-catalog/pull/175#discussion_r4755673082.

## What changed

- `README.courseCatalogDataTable.v1.md`: `displayData?: CourseListSearchResponse`, described as the catalog search response for courses only.
- `README.courseCatalogDataTableCardView.v1.md`: `displayData?: CourseListSearchResponse`, described as including only courses.

## Testing

Two Markdown lines; nothing was run.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
