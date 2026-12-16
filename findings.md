# Findings, 2026-12-16

Paragon `release-23.x` at e7bc5816a. 33 openedx repos at their default branch that day. Component usage from `dependent-usage.json` on `next` (same day).

## Class usage

14,102 matches in `className` / `classNames()` string literals, 13,797 of them defined in Paragon's built CSS (651 distinct names).

| Option | Unchanged | Renamed | Same name, different value | No equivalent |
|---|---|---|---|---|
| Own CSS, same names | 13,797 | 0 | 0 | 0 |
| Bootstrap 5.3.9 | 12,045 | 1,673 | 0 | 79 |
| Bootstrap 6.0.0-alpha.2 | 11,309 | 1,955 | 0 | 533 |
| Tailwind 4.3.5 | 5,015 | 3,878 | 2,790 | 2,114 |

- The Bootstrap rows check that the name exists, not that it renders the same. Their "unchanged" includes 1,754 uses of Paragon-only classes.
- Tailwind row: 473 mapped names compared by computed style in Chromium at 500, 700, 900, 1100, 1300 and 1500px. 462 matched. Not matched: `text-muted`, `text-black`, `bg-black`, `font-weight-bolder`, `font-weight-semibold`, `rounded-circle`, `rounded-pill`, `sr-only-focusable`, `text-monospace`, `overflow-scroll`, `clearfix`.
- `text-black`, `bg-black` and `font-weight-semibold` are used by apps but not defined in Paragon's CSS.
- 2,603 utility class names shipped, 556 used by a checked repo. All utility CSS is 16.6 KB gzipped, the used part 5.9 KB.

## Cascade layers (Chromium)

- `!important` utility in `paragon` beats an unlayered brand rule.
- Without `!important`, a utility in `paragon` loses to an `app` rule.
- A `utilities` layer between `site` and `brand` beats `paragon`, `app` and `site`, and loses to `brand` and to unlayered brand CSS.
- With no layers (`frontend-build`), a later app rule of equal specificity beats a utility that has no `!important`.

## Tooltip triggers (hover / focus / `aria-describedby`)

| Library | `<button>` | disabled `<button>` | `<span>` | `<span tabindex=0>` |
|---|---|---|---|---|
| react-bootstrap 1.6.8 | yes / yes / yes | yes / no | yes / no | yes / yes / yes |
| React Aria 1.23.0, bare child | no / no | no / no | no / no | no / no |
| React Aria, in `Focusable` | yes / yes / yes | yes / no | yes / yes / yes, with console warnings | yes / yes / yes |
| Base UI 1.9.0 | yes / yes / no | yes / no | yes / no | yes / yes / no |
| Radix 1.8.4 | yes / yes / yes | yes / no | yes / no | yes / yes / yes |

## Bundles, gzipped, without React

react-bootstrap 1.6.8 32 KB, Radix 50 KB, React Aria 70 KB, Base UI 95 KB. Roughly equivalent sets, not identical.

## Themes

Asked: is custom CSS in apps what makes theming hard? `overhangio/tutor-indigo` at 919376c loads its frontend CSS from `edly-io/brand-openedx` at tag `indigo-3.1.1`. `edx/elm-theme` at d22a9cf.

**Elm:** about 600 token values. Beyond those, one rule for font smoothing and two rules that set Paragon variables for buttons inside alerts and modal footers. Its 388-line `_overrides.scss` is not imported by anything.

**Indigo**, `_overrides.scss` compiled without its dark theme: 688 rules, 1,814 declarations, 403 `!important`. With dark: 1,652 rules, 4,131 declarations, 995 `!important`.

Without dark:

| | Count |
|---|---|
| Declarations replacing a property the app's own CSS sets | 131 (7%) |
| Declarations on Paragon classes or elements inside them | 831 (46%) |
| Declarations on bare elements inside an app scope | 394 (22%) |
| Rules with a utility or grid class in the selector | 329 (48%) |

- The 7% is a minimum. Bare elements were not traced back to app CSS.
- It also cannot see a place where an app skipped a Paragon component, which is the problem the review threads describe.
- App stylesheets: 334 of 987 colour declarations (34%) are hardcoded.

## Accidental theming hooks

- App stylesheets style 1,381 class names that are not Paragon's and are used in `className`.
- Indigo targets 130 app class names. 119 of them are in that set; 11 have no app CSS.
- Paragon ADR 0019: class names "should really be considered internal implementation details of Paragon components, and not used by consumers directly".
- Paragon ADR 0021: application tokens let a brand set variables an app defines. `frontend-app-catalog` defines seven.
- `frontend-base` runs css-loader with `modules.mode: 'icss'`, which does not scope class names. No checked repo has a `.module.css` or `.module.scss` file.

## Review threads

Read: the 96 threads mentioning styling or components, of 221 with Brian in them, on 34 `frontend-app-catalog` PRs and the FC-0137 PRs in `frontend-app-learner-dashboard` (#875, #878 to #881) and `frontend-app-learning` (#2159, #2231 to #2233, #2268). About 20 ask for custom styling to go. By reading, not by script, they have four causes:

1. Paragon already did it: openedx/frontend-app-catalog#5, #7, #30, openedx/frontend-app-learner-dashboard#878 (`Sticky`).
2. Figma does not match Paragon: `Badge` in openedx/frontend-app-catalog#176 and openedx/frontend-app-learner-dashboard#879. The designer pulls from the Open edX Paragon Figma file.
3. Paragon has a gap: openedx/paragon#3972 (XXL in `Layout`), #4604 (`Sticky` z-index), #4594 (`CardView` font size).
4. Paragon has no such component: openedx/paragon#4607 (info strip), progress ring and donut in openedx/frontend-app-learning#2233.

Paragon issues that came out of them: 14, of which 10 are open (#3707, #3767, #3792, #3852, #3972, #3991, #4543, #4604, #4605, #4607) and 4 closed (#3660, #3940, #4002, #4594).

## Tailwind as a build tool (4.3.5, Chromium)

- A component class written with `@apply` compiles to plain CSS that reads `--pgn-*` variables. With no Tailwind on the page it rendered correctly and followed a runtime token change.
- A theme rule written the same way compiled to plain CSS and overrode the component.
- Prefixed utilities (`tw:px-2`) in markup work beside Paragon's own classes. The prefix has to be on both the theme and the utilities import.
- In a top-level layer declared after `frontend-base`'s, those utilities beat app CSS. Nested in the `paragon` layer, app CSS beat them.
- Not tested: a real `frontend-base` site build scanning apps, npm plugins and site config.

## Not checked

Third-party plugins, brand packages outside the org, XBlocks, course-author HTML, screen readers, right-to-left rendering, React 19.

## Rerunning the scripts

They were run from a scratch layout and use relative paths: `ref/paragon` (built, with `dist/core.css` and `dist/light.css`), `ref/consumers/*` (the 33 clones), `work/usage.json` (output of `usage.js`), and a `lab/` folder holding the other scripts and the npm packages. `ref/themes/edly-brand` is the Indigo brand package. Order: `usage.js`, `compare-tailwind.js`, `buckets.js`. `tooltips.js` expects `tooltips.jsx` bundled by esbuild to `b/tt.out.js`.
