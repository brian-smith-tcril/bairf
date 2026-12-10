## Summary

`CourseTabPage` (`src/pages/CourseTabPage.tsx`) wraps each course page: it sets the document title and redirects a learner who is denied access. This renames it to `CoursePageWrapper`, the name settled in https://github.com/openedx/frontend-app-learning/pull/2231#issuecomment-7557126566. That comment proposes making `TabPage` and `LoadedTabPage` generic so non-course pages can use them, with a `PathwayTabPage` and a `CourseTabPage` on top, and the second name was taken by this component. **Rename only; no behavior change.**

## What changed

- `src/pages/CourseTabPage.tsx` is now `src/pages/CoursePageWrapper.tsx`, and the component in it is `CoursePageWrapper`.
- The six pages that render it (`CourseExitPage`, `CoursewarePage`, `DatesPage`, `LivePage`, `OutlinePage`, `ProgressPage`) import and render it under the new name.

## Testing

Run on master at `5bcb3bb5`, Node 24.22.3.

- `git grep -i CourseTabPage` finds nothing after the rename.
- `npm run lint` reports 0 errors.
- `npm run build` (which runs `tsc`) passes.
- `npm run test`: 189 suites, 1927 tests pass.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
