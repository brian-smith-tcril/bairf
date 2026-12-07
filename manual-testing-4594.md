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
