# Where `DataTable`'s small text hits cards: a sweep of the openedx org

For openedx/paragon#4594. Done 2026-12-04, from source on each repo's default branch; nothing was rendered or measured in a browser.

Decided (Brian, 2026-12-04): Paragon 22 is ignored. It is not addressed there and not mentioned in the issue. The Paragon 22 rows below stay as a record of what was read; the four Paragon 23 call sites are summarised on their own under "On Paragon 23 only".

## What in a card inherits the wrapper's size

`.pgn__card` sets no `font-size` of its own (Paragon 23.23.0, `dist/core.min.css`), so the wrapper's size reaches every piece of card text that does not pin its own.

- **Scaled, un-sized text:** anything with no size of its own, such as a `Card.Section` body, a bare `<p>`, a `Hyperlink`.
- **Scaled, percent-sized text:** `Badge` (`75%`), `Card.Footer`'s `textElement` (`75%`), `Card.Status` (`87.5%`), `Chip`'s label (`75%`), `.small` and `<small>` (`87.5%`), `.x-small` (`75%`). These compound with the wrapper.
- **Not scaled, rem-sized text:** `Card.Header`'s title and subtitle, `Card.Section`'s `title`, headings and `.h1` to `.h6`, buttons, form inputs, `.micro`, `.lead`. A percent-sized child of one of these (a `Badge` inside a `Card.Header` subtitle) is relative to that rem size, so it is not scaled either.

The wrapper's own size differs by major:

| Paragon | `.pgn__data-table-wrapper` | Un-sized card text at an 18px base |
|---|---|---|
| 22 (checked at v22.20.3 and v22.20.5) | `font-size: $font-size-sm`, and `$font-size-sm` is `.875rem` | 14px, where 18px outside a `DataTable` |
| 23 (checked at 23.23.0 and `release-23.x` bef2e1461c) | `font-size: var(--pgn-typography-font-size-sm)`, and the token is `87.5%` | 15.75px, where 18px outside a `DataTable` |

## The call sites

An org code search for `CardView` (`CardView org:openedx`, 173 file hits, results complete) finds ten `CardView` call sites in five apps. Every other hit is a mobile app, a legacy Backbone view in openedx-platform, Paragon itself, docs, a test or a type.

| App (Paragon in lock) | Call site | Card component | Scaled by the wrapper | Pinned, not scaled |
|---|---|---|---|---|
| frontend-app-catalog (23.23.0) at f96913a | `src/slots/CourseCatalogDataTableSlots/CatalogDataTableCardViewSlot/index.tsx` | `CourseCard` | `Card.Footer` start date | `Card.Header` title and subtitle, and the org `Badge` inside the subtitle |
| frontend-app-learning (23.24.0) at a40b7da | `src/courseware/course/course-exit/CourseRecommendations.jsx` | `CourseCard`, in the same file | `Card.Footer` text ("Course") | `Card.Header` title and subtitle |
| frontend-app-authoring (23.23.3) at 475a3dff | `src/taxonomy/TaxonomyListPage.tsx` | `TaxonomyCard` | nothing found | `Card.Header`; the description, by `.taxonomy-card-body { font-size: 18px; }` in `TaxonomyCard.scss`; the footer `Button` |
| frontend-app-authoring | `src/files-and-videos/generic/FileTable.jsx` | `GalleryCard` | `Chip` label (the file type) | the file name, by `.picture-title { font-size: 12px; }` in `GalleryCard.scss` |
| frontend-app-admin-portal (22.20.3) at 0a1e2b84 | `src/components/PeopleManagement/PeopleManagementTable.jsx` | `OrgMemberCard` | the email `<p>`, the joined date, the enrollment count, the "View more" link: all un-sized | the `h3` name and the `h5` labels |
| frontend-app-admin-portal | `src/components/learner-credit-management/MultipleBudgetsPicker.jsx` | `BudgetCard`, which renders `SubBudgetCard` | the `.small` balance labels and amounts in `SubBudgetCardUtilization` | `Card.Header`, the `h4` section title |
| frontend-app-admin-portal | `src/components/learner-credit-management/search/CatalogSearchResults.jsx` | `CourseCard`, which renders `BaseCourseCard` | the `Badge`, the `.small` important-dates section, `Card.Footer` text | `Card.Header`, the `.h4` price, the `.micro` "Per learner price" |
| frontend-app-admin-portal | `src/components/ContentHighlights/HighlightStepper/HighlightStepperSelectContentSearch.tsx` | `ContentSearchResultCard`, which renders `ContentHighlightCardItem` | `Card.Footer` text, the `.small` "Archived" line | `Card.Header` |
| frontend-app-enterprise-public-catalog (22.20.5) at e626645 | `src/components/catalogSearchResults/CatalogSearchResults.jsx` | `CourseCard` or `ProgramCard` | course: the un-sized price and pacing `<p>`, the catalog `Badge`s. Program: the `Badge`s, the `.x-small` course count | `Card.Header`; the program subtitle's `.small`, which sits inside the rem-sized subtitle |
| frontend-app-enterprise-public-catalog | `src/components/catalogNoResultsDeck/CatalogNoResultsDeck.jsx` | the same two cards | the same | the same |

## What it adds up to

- **Nine of the ten call sites have card text scaled by the wrapper.** The tenth, `TaxonomyCard`, escapes only because its description is pinned in pixels.
- **`Card.Header` is why it mostly goes unnoticed.** Every card's title and subtitle are rem-sized, so the largest text in each card is untouched and what shrinks is the secondary text.
- **The widest hits are un-sized body text on Paragon 22:** `OrgMemberCard`'s email, date and count, and the public catalog `CourseCard`'s price and pacing line, are 14px where the same markup outside a `DataTable` is 18px.
- **`Card.Footer`'s text is the most common hit:** four call sites (catalog, learning, and two in admin-portal).
- **No app resets the wrapper's size.** None of the five apps has a rule on `.pgn__data-table-wrapper` or `.pgn__data-table-card-view` that sets `font-size`. Two cards pin individual text in pixels instead: `TaxonomyCard`'s `18px` (there since openedx/frontend-app-authoring#622, 2023-10; it equals the base size) and `GalleryCard`'s `12px`. openedx/frontend-app-catalog#176 adds the first reset, on its own class.

## On Paragon 23 only

Four call sites: frontend-app-catalog, frontend-app-learning, and two in frontend-app-authoring.

- **Three of the four have card text scaled by the wrapper,** and every hit is percent-sized text: `Card.Footer` text in catalog and learning, the `Chip` label in authoring's `GalleryCard`.
- **No un-sized card text was found at these four.** Un-sized text would inherit the wrapper's size (15.75px where 18px), but none of these cards has any: `TaxonomyCard`'s description is the one candidate and it is pinned at `18px`.
- **No reset** in any of the three apps; openedx/frontend-app-catalog#176 adds the first.

## What this did not cover

- Rendered sizes: everything above is read from source and from Paragon's stylesheets.
- Repositories outside the openedx org, forks, and branches other than each default branch.
- A `DataTable` that renders cards without `CardView`.
- `FileThumbnail` inside `GalleryCard`, and the `actions` menus inside card headers, were not read.
