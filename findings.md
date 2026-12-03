# Silenced warnings in learning's `src/setupTest.js`

Question: do the `defaultProps` silences at openedx/frontend-app-learning `0b2182a2` `src/setupTest.js` line 24 (under openedx/paragon#3043, "fixable in Paragon") and line 30 (under openedx/paragon#4523, "react-bootstrap's, not fixable in Paragon") name the right components?

Checked 2026-12-02 by reading source only. No test was run with a silence removed.

Versions the lockfile at `0b2182a2` resolves: `@openedx/paragon` 23.23.1, `react-bootstrap` 1.6.8, `react` / `react-dom` 18.3.1, `react-overlays` 5.2.1. Read from an installed `node_modules` at those same versions.

## How React 18.3.1 decides to warn

`react-dom/cjs/react-dom.development.js`:

- The "function components" message has one site, `validateFunctionComponentInDev`, called from `mountIndeterminateComponent`, `mountLazyComponent` and `updateMemoComponent`. A `forwardRef` or class component with `defaultProps` does not reach it.
- It is deduplicated by name: `didWarnAboutDefaultPropsOnFunctionComponent[componentName]`, where the name is `displayName || name`. Two different components with the same name produce one warning, from whichever mounts first.

## Line 24, openedx/paragon#3043: 29 names

All 29 are plain function components with an `X.defaultProps =` assignment in Paragon 23.23.1 `dist/` (same in `src/`, all `.jsx`). None is a `forwardRef` or class, none is missing.

| Name | Paragon 23.23.1 file | Reached from learning through |
| --- | --- | --- |
| AlertModal | `Modal/AlertModal` | `AccountActivationAlert.jsx` |
| CardItem, CardView | `DataTable/CardView` | `CourseRecommendations.jsx` |
| CollapsibleBody, CollapsibleTrigger, CollapsibleVisible | `Collapsible/*` | `Collapsible` in 4 files |
| DataTable, DataTableLayout, Table, TableFooter | `DataTable/*` | `GradeSummaryTable.jsx`, `DetailedGradesTable.jsx`, `CourseRecommendations.jsx` |
| FormControlDecoratorGroup | `Form/FormControlDecoratorGroup` | `SearchFieldInput` renders `FormControl`, which always renders it |
| FormControlDecorator | `Form/FormControlDecorator` | only `@edx/frontend-lib-special-exams` `ExamCode.js` (`trailingElement`); learning's own source never passes `leadingElement` or `trailingElement` |
| MarketingModal, ModalDialogHero, ModalDialogHeroBackground, ModalDialogHeroContent | `Modal/*` | `NewUserCourseHomeTourModal.jsx` |
| ModalDialogBody, ModalDialogFooter, ModalDialogTitle, StandardModal | `Modal/*` | `CelebrationModal.jsx`, `WeeklyGoalCelebrationModal.jsx` |
| ModalPopup, PopperElement | `Modal/*` | `ModalPopup` imported in 1 file |
| PopoverContent | `Popover/index` | `Popover.Content` in the progress tab tooltips |
| SearchFieldAdvanced, SearchFieldInput, SearchFieldLabel, SearchFieldSubmitButton | `SearchField/*` | `CoursewareSearchForm.jsx` |
| StatefulButton | `StatefulButton/index` | `BookmarkButton.tsx` |
| Tabs | `Tabs/index` | `CoursewareResultsFilter.jsx` |

Paragon 23.23.1 has 50 more plain-function components with `defaultProps` that are not on the list; the list is what learning renders, not what Paragon has.

### `Tabs` belongs to both issues

Paragon's `Tabs` (`src/Tabs/index.jsx`, `Tabs.defaultProps` at line 204) renders `BaseTabs`, imported from `react-bootstrap/Tabs`. react-bootstrap 1.6.8's `Tabs` is also a plain function with `Tabs.defaultProps` and `Tabs.displayName = 'Tabs'` (`cjs/Tabs.js` lines 103-104). Same name, so React logs one `Warning: Tabs: ...`, from Paragon's (the parent mounts first). When Paragon drops its own `Tabs.defaultProps`, react-bootstrap's `Tabs` logs the identical text. That name is not fixable by Paragon's #3043 work alone, and line 30's pattern does not cover it.

### Five of the 29 are already fixed upstream

Paragon v23.24.0 (2026-11-27) converted these to TypeScript without `defaultProps`: `CollapsibleBody`, `CollapsibleTrigger`, `CollapsibleVisible` (openedx/paragon#4145), `StatefulButton` (openedx/paragon#4138), `FormControlDecorator` (in the v23.23.1..v23.24.0 range). Learning's range is `^23`; its lock is at 23.23.1. On `release-23.x` at `bef2e1461` the other 24 still have `defaultProps`.

### The link

openedx/paragon#3043 is open and is the umbrella. Its comments hand the work to openedx/paragon#3739 (convert the remaining JavaScript components) and openedx/paragon#3744 (remove `defaultProps` from components already in TypeScript). All 29 were `.jsx` at 23.23.1, so they fall under #3739.

## Line 30, openedx/paragon#4523: `Overlay`, `OverlayTrigger`

Both are plain functions with `defaultProps` in react-bootstrap 1.6.8 (`cjs/Overlay.js:107`, `cjs/OverlayTrigger.js:204`). Paragon's own `Overlay` and `OverlayTrigger` (`src/Overlay/index.tsx`) share the names but have no `defaultProps`, so the pattern cannot be hiding a Paragon-owned warning.

Enumerated across react-bootstrap 1.6.8 `cjs/`: 44 `X.defaultProps =` assignments. 41 are `forwardRef` components, which React 18.3.1 does not warn for. 3 are plain functions: `Overlay`, `OverlayTrigger`, `Tabs`. So the react-bootstrap-origin warnings of this kind are those three names, not "many". `react-overlays` 5.2.1 has one more (`DropdownMenu`), but react-bootstrap's `DropdownMenu` uses the `useDropdownMenu` hook from that module, not the component.

## Line 26, `Icon` (react-share)

Paragon's `Icon` has no `defaultProps` at 23.23.1, so the react-share silence is not also hiding a Paragon warning.

## Not checked

- Whether each of the 29 actually fires in learning's test suite (a run with line 24 removed would say). `FormControlDecorator` is the one with only an indirect path.
- React 19 behavior for the 41 `forwardRef` components.

## After the Paragon 23.24.0 bump (2026-12-02)

Master at `ed620369` (openedx/frontend-app-learning#2284) locks Paragon 23.24.0; react-bootstrap is still 1.6.8. Checked in a fresh fork clone with `npm ci`.

- Static, installed `dist/`: `CollapsibleBody`, `CollapsibleTrigger`, `CollapsibleVisible`, `FormControlDecorator`, `StatefulButton` have no `defaultProps`. The other 24 names on the #3043 line are still plain functions with `defaultProps`.
- Observed, one full `npm run test` with a temporary log line in `silenceMessage` (302 silenced messages): on the #3043 line exactly those 24 names fired and none of the five. Every name on the other lines fired too: `Icon`, `Exam`, `ExamWrapper`, `LtiProviderExamInstructions`, `RestProviderInstructions`, `Overlay`, `OverlayTrigger`, `findDOMNode`, both React Router flags. No pattern in the list is dead.
- With the five names removed, a full run printed 0 "Support for defaultProps" lines and 0 "Expected test not to call console." failures.
- `src/product-tours/ProductTours.test.jsx` failed in both full local runs (2 to 4 tests: "Exceeded timeout of 5000 ms" and "Unable to find role=button name Okay"), with and without the removal. Alone, the file passed 1 of 2 runs and the "for eligible existing users" block passed 3 of 3. CI `tests` on `ed620369` is green. Local load was high (8 cores, load average 13). Read as a load-sensitive flake, not looked into further.

## Outcome (2026-12-03)

openedx/frontend-app-learning#2289 removes the five names (`577aa30e` on fork branch `drop-fixed-paragon-silences`, based on master `9b69394f`). Tests were run on `ed620369`; `9b69394f` locks the same Paragon 23.24.0 and react-bootstrap 1.6.8. Not re-run on the new base.
