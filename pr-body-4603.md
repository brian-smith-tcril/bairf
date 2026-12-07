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

In the three openedx applications on Paragon 23 that use `CardView`, rendered with made-up data:

| Application | Card view | What changes | Before | After |
|---|---|---|---|---|
| frontend-app-catalog | Catalog page | `Card.Footer` text (the start date) | 11.8px | 13.5px |
| frontend-app-learning | Course-exit recommendations | `Card.Footer` text ("Course") | 11.8px | 13.5px |
| frontend-app-authoring | Files gallery | File-type `Chip` label | 11.8px | 13.5px |
| frontend-app-authoring | Taxonomy list | Nothing; byte-identical | | |

On the catalog page the footer becomes the size it already is on the catalog home page, where the same card is outside a `DataTable`.

## Screenshots

Docs site, the card view example on the `DataTable` data views page:

| Before | After |
|---|---|
| <img width="1603" height="1252" alt="card-view-before" src="https://github.com/user-attachments/assets/ef5f7902-d309-431f-b742-ad66afd631a6" /> | <img width="1603" height="1280" alt="card-view-after" src="https://github.com/user-attachments/assets/db850200-8f26-47d3-b840-4b33250ad801" /> |

Docs site, the table example on the same page (identical before and after):

<img width="1603" height="1000" alt="table-after" src="https://github.com/user-attachments/assets/cdf81230-ae11-470f-90c7-1f602117a80d" />

frontend-app-catalog, the catalog page:

| Before | After |
|---|---|
| <img width="2144" height="985" alt="catalog-courses-before" src="https://github.com/user-attachments/assets/3234cafa-8036-4885-b1b6-0d3ec2d42362" /> | <img width="2144" height="990" alt="catalog-courses-after" src="https://github.com/user-attachments/assets/9c28ce8f-f67b-47d0-af21-3aa7eb48045d" /> |

frontend-app-learning, the course-exit recommendations:

| Before | After |
|---|---|
| <img width="2624" height="1016" alt="learning-recommendations-before" src="https://github.com/user-attachments/assets/044bb386-4690-4dd3-af3e-cec4536b9196" /> | <img width="2624" height="1022" alt="learning-recommendations-after" src="https://github.com/user-attachments/assets/756a3d23-caf3-4515-95e3-dd593dccef09" /> |

frontend-app-authoring, the Files gallery:

| Before | After |
|---|---|
| <img width="2560" height="1171" alt="authoring-files-before" src="https://github.com/user-attachments/assets/9e1db0c4-2a83-4e17-bf3b-329a76e9e5e1" /> | <img width="2560" height="1171" alt="authoring-files-after" src="https://github.com/user-attachments/assets/565f005a-c916-4d7f-bcff-9fd8abae118d" /> |

frontend-app-catalog, the home page, where the same card is outside a `DataTable` (identical before and after):

<img width="2528" height="753" alt="catalog-home-after" src="https://github.com/user-attachments/assets/608428e6-5125-4d1f-81a5-8670f9af6848" />

frontend-app-authoring, the taxonomy list (identical before and after):

<img width="2560" height="858" alt="authoring-taxonomy-after" src="https://github.com/user-attachments/assets/25482039-39c2-4e07-a59a-4215ab18089c" />

The application renders use made-up data; how each was made is under "Scripted browser checks".

## Testing

- `npm run lint`: passes (stylelint, eslint, and the workspaces' own lint).
- `npm run test`: 144 suites, 1003 tests, 97 snapshots pass.
- Docs site, `/components/datatable/dataviews/`, with and without the change: the measurements above, in full under "Scripted browser checks".
- frontend-app-catalog, frontend-app-learning and frontend-app-authoring, with and without the change: the table above, in full under "Scripted browser checks".
- Not tested: themes other than the docs site's default, a right-to-left layout, the `example` app, and the learning and authoring pages against a backend with real data.

## Decisions

Three decisions, the first being why the reset is on the card view and the small size stays on the wrapper.

<details>
<summary>Full decision log</summary>

# Decisions for openedx/paragon#4594

1. **The font size is reset on the card view, not moved off the wrapper.** `.pgn__data-table-card-view` gets `font-size: var(--pgn-typography-font-size-base)`; `.pgn__data-table-wrapper` keeps `font-size: var(--pgn-typography-font-size-sm)`. The alternative in #4594 was to move the small size onto the table contents and the status text, the parts the review of #1009 named. `DataTable` renders `children`, or its default parts when there are none, directly inside the wrapper (`src/DataTable/index.jsx`), so everything a consumer composes there inherits the small size today. Moving the rule would grow any such content that is not under a selector Paragon names from 87.5% to 100%, and that content cannot be listed from Paragon. Resetting on the card view changes text inside `CardView` and nothing else.

2. **The reset is to the base size token, so card text does not follow an ancestor's font size.** `--pgn-typography-font-size-base` is `1.125rem` in the default theme, the size text has on a page that sets none of its own. A card in a `CardView` now has that size even when the `DataTable` sits inside an element with a different font size, where the same card outside a `DataTable` would inherit that element's size. CSS has no way to undo one ancestor's percentage and keep the rest of the chain, short of dividing by the wrapper's own value.

3. **No test was added.** The change is one declaration in a stylesheet, and Jest maps every `.scss` import to `identity-obj-proxy` (`package.json`, `jest.moduleNameMapper`), so no test in the repository sees a stylesheet. The check is the before and after renders of the `DataTable` docs page and of the three applications that use `CardView`.

</details>

<details>
<summary>Scripted browser checks</summary>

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

</details>

🤖 Generated with [Claude Code](https://claude.com/claude-code)
