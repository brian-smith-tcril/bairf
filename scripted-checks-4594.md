# Scripted browser checks for openedx/paragon#4594

These checks were scripted, not done by hand: a script drove a headless Chrome over the DevTools protocol, loaded each page, read computed styles and took the screenshots. Nobody clicked through the pages.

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

## Consuming applications

The three openedx applications on Paragon 23 that render cards with `CardView`, each at its default branch on 2026-12-07 with the Paragon version in its lockfile. No backend and no sign-in were used; the rows are made up.

"Before" is the application as installed. "After" is the same install with the one declaration this change adds to Paragon's built `core.min.css` inserted into the application's installed copy of that file: `font-size:var(--pgn-typography-font-size-base);` in `.pgn__data-table-card-view`. Paragon was built with and without the change, and that inserted declaration is the only difference between the two `core.min.css` files. Each page's stylesheets were read back to confirm which form of the rule was live.

How each was rendered:

- **frontend-app-catalog** (f96913a, Paragon 23.23.0): the real catalog page (`/catalog/courses`) and home page (`/catalog/`), with `fetchCatalogSearch` returning the repository's bundled `mockCatalogSearchResponse`.
- **frontend-app-learning** (817d7a4, Paragon 23.24.0): the `CourseCard` from `CourseRecommendations.jsx` on a temporary route, inside a `DataTable` and `CardView` with the same props and wrapping markup as `CourseRecommendations`, with four made-up courses.
- **frontend-app-authoring** (9e0c4fcc, Paragon 23.23.3): `GalleryCard` and `TaxonomyCard` on a temporary page, each inside a `DataTable` and `CardView` with the props copied from `FileTable.jsx` and `TaxonomyListPage.tsx`, with made-up files and taxonomies. Paragon's and the brand's stylesheets were linked at the start of `<head>`, where frontend-platform puts them. The Files toolbar's sort and view controls are not in the render.

| Application | Card view | Text | Before | After |
|---|---|---|---|---|
| catalog | Catalog page, `CourseCard` | `Card.Footer` text ("Starts: Winter 2025") | 11.8125px | 13.5px |
| catalog | Catalog page, `CourseCard` | Title, course number, org badge | 18px, 14px, 10.5px | 18px, 14px, 10.5px |
| catalog | Catalog page | Height of the `DataTable` wrapper | 460.4px | 463.0px |
| catalog | Home page, the same card outside a `DataTable` | `Card.Footer` text | 13.5px | 13.5px |
| learning | Course-exit recommendations, `CourseCard` | `Card.Footer` text ("Course") | 11.8125px | 13.5px |
| learning | Course-exit recommendations, `CourseCard` | Title, subtitle | 18px, 14px | 18px, 14px |
| learning | Course-exit recommendations | Height of the `DataTable` wrapper | 476.1px | 478.8px |
| authoring | Files gallery, `GalleryCard` | File-type `Chip` label | 11.8125px | 13.5px |
| authoring | Files gallery, `GalleryCard` | File name | 12px | 12px |
| authoring | Files gallery | Height of the rendered section | 585.5px | 585.5px |
| authoring | Taxonomy list, `TaxonomyCard` | Title, org count, description, "Read only" badge | 22px, 18px, 18px, 12px | 22px, 18px, 18px, 12px |

After the change the catalog page's card footer is the size it already is on the home page. The catalog home page and the authoring taxonomy list render byte-identically before and after.

## Not tested

- Any theme other than the docs site's default.
- A right-to-left layout.
- The `example` app.
- The learning and authoring pages themselves, with a backend and real data; the Videos page, which uses the same `GalleryCard`.
- `Card.Footer`'s text before the change was not measured on the docs site; in catalog and learning it was 11.8125px.
