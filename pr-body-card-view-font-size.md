## Summary

`.pgn__data-table-wrapper` sets the small font size for the table, and `CardView` renders inside that wrapper, so text in a card was smaller in a `CardView` than in the same card anywhere else on the page. This resets the font size on the card view. **Card text in a `CardView` gets larger; the table, the status lines and the footer do not change.**

Resolves #4594.

## What changed

- `src/DataTable/index.scss`: `.pgn__data-table-card-view` sets `font-size: var(--pgn-typography-font-size-base)`.

Computed font sizes on the docs site's `DataTable` data views page, default theme:

| Text in a `CardView` card | Before | After |
|---|---|---|
| Text with no size of its own (the sample card's `dt` and `dd`) | 15.75px | 18px |
| `Badge` | 11.8px | 13.5px |
| Card title | 22px | 22px |

The table example on the same page renders byte-identically before and after.

## Testing

- `npm run lint`: passes (stylelint, eslint, and the workspaces' own lint).
- `npm run test`: 144 suites, 1003 tests, 97 snapshots pass.
- Docs site, `/components/datatable/dataviews/`, with and without the change: the measurements above, in full under "Manual testing".
- Not tested: themes other than the docs site's default, a right-to-left layout, the `example` app, a consuming application.

## Decisions

Three decisions, the first being why the reset is on the card view and the small size stays on the wrapper.

<details>
<summary>Full decision log</summary>

# Decisions for openedx/paragon#4594

1. **The font size is reset on the card view, not moved off the wrapper.** `.pgn__data-table-card-view` gets `font-size: var(--pgn-typography-font-size-base)`; `.pgn__data-table-wrapper` keeps `font-size: var(--pgn-typography-font-size-sm)`. The alternative in #4594 was to move the small size onto the table contents and the status text, the parts the review of #1009 named. `DataTable` renders `children`, or its default parts when there are none, directly inside the wrapper (`src/DataTable/index.jsx`), so everything a consumer composes there inherits the small size today. Moving the rule would grow any such content that is not under a selector Paragon names from 87.5% to 100%, and that content cannot be listed from Paragon. Resetting on the card view changes text inside `CardView` and nothing else.

2. **The reset is to the base size token, so card text does not follow an ancestor's font size.** `--pgn-typography-font-size-base` is `1.125rem` in the default theme, the size text has on a page that sets none of its own. A card in a `CardView` now has that size even when the `DataTable` sits inside an element with a different font size, where the same card outside a `DataTable` would inherit that element's size. CSS has no way to undo one ancestor's percentage and keep the rest of the chain, short of dividing by the wrapper's own value.

3. **No test was added.** The change is one declaration in a stylesheet, and Jest maps every `.scss` import to `identity-obj-proxy` (`package.json`, `jest.moduleNameMapper`), so no test in the repository sees a stylesheet. The check is the before and after screenshots of the `DataTable` docs page.

</details>

<details>
<summary>Manual testing</summary>

# Manual testing for openedx/paragon#4594

Run on 2026-12-07 against the docs site's dev server (`npm run develop --workspace=www`), on `release-23.x` at 45a4049f with and without the change. The docs site compiles its theme stylesheet once at start, so `npm run build-themes --workspace=www` was rerun after each change to `src/DataTable/index.scss`.

Browser: headless Chrome 158, 1280px wide viewport, device pixel ratio 2, the docs site's default theme. Font sizes are computed styles read from the page, not estimates from the screenshots.

Page: `/components/datatable/dataviews/`.

## Card view example ("CardView and alternate table components")

| Text | Before | After |
|---|---|---|
| `.pgn__data-table-wrapper` | 15.75px | 15.75px |
| `.pgn__data-table-card-view` | 15.75px | 18px |
| Card `dt` and `dd` ("Director", "Hayao Miyazaki"), which have no size of their own | 15.75px | 18px |
| Card title (`.pgn__card-header-title-md`) | 22px | 22px |
| "Showing 1 - 3 of 20." above and below the cards | 15.75px | 15.75px |
| "Filters" button, "1 of 7" pagination button | 18px | 18px |
| Height of the whole wrapper | 594px | 608px |

The sample card asks for a random picture on every load, so for the two screenshots the three card images were pointed at one fixed picture in the page. Nothing else on the page was altered.

## Table example ("DataTable.Table")

Header cells and body cells are 15.75px, and the "Assign" button is 18px, before and after. The before and after screenshots of this example are byte-identical.

## Percent-sized text in a card

The sample card has no `Badge` and no `Card.Footer` text, so these were measured by adding an element to the page with the change applied and reading its computed font size:

| Element | Where it was added | Font size |
|---|---|---|
| `<span class="badge badge-light">` | in a card inside the card view | 13.5px |
| `<span class="badge badge-light">` | in the wrapper, outside the card view (the size a card inherited before the change) | 11.8125px |
| `<span class="badge badge-light">` | in `body`, outside any `DataTable` | 13.5px |
| `Card.Footer`'s text element (`.pgn__card-footer-text` in `.pgn__card-footer`) | in a card inside the card view | 13.5px |

## Not tested

- Any theme other than the docs site's default.
- A right-to-left layout.
- The `example` app.
- A consuming application.
- `Card.Footer`'s text before the change was not measured; it uses the same 75% size as `Badge`.

</details>

🤖 Generated with [Claude Code](https://claude.com/claude-code)
