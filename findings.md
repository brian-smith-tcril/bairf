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

## Not checked

Third-party plugins, brand packages outside the org, XBlocks, course-author HTML, screen readers, right-to-left rendering, React 19.

## Rerunning the scripts

They were run from a scratch layout and use relative paths: `ref/paragon` (built, with `dist/core.css` and `dist/light.css`), `ref/consumers/*` (the 33 clones), `work/usage.json` (output of `usage.js`), and a `lab/` folder holding the other scripts and the npm packages. Order: `usage.js`, `compare-tailwind.js`, `buckets.js`. `tooltips.js` expects `tooltips.jsx` bundled by esbuild to `b/tt.out.js`.
