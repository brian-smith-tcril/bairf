> [!NOTE]
> This issue was written by Claude (Claude Code) and reviewed before posting.

**Goal:** a card rendered by `CardView` inside a `DataTable` has the same text sizes as the same card anywhere else on the page.

**Why:** `.pgn__data-table-wrapper` sets `font-size: var(--pgn-typography-font-size-sm)`, which is `87.5%`:

https://github.com/openedx/paragon/blob/bef2e1461ced0644148a5563039bd4e52f6b6b2b/src/DataTable/index.scss#L13-L14

That wrapper holds everything `DataTable` renders, `CardView` included:

https://github.com/openedx/paragon/blob/bef2e1461ced0644148a5563039bd4e52f6b6b2b/src/DataTable/index.jsx#L229

So every percent-sized piece of text in a card is scaled by a further 87.5%. Computed from the default theme's tokens (18px base): a `Badge` (`--pgn-typography-badge-font-size: 75%`) and `Card.Footer`'s text (`--pgn-typography-footer-text-font-size`, which is `--pgn-typography-font-size-xs`, `75%`) are 13.5px in a card outside a `DataTable` and 11.8px in the same card inside a `CardView`. Rem-sized text in the card, such as `Card.Header`'s title and subtitle, is not scaled, so the card's proportions change and not only its size.

The small size was added for the table. #1009 (released in 17.3.1) describes it as "Font size equals to `$font-size-sm` for all elements in the table." Its [review](https://github.com/openedx/paragon/pull/1009#discussion_r779556156) asked for the Figma spec for `DataTable` to be followed, "the font sizes within the filters and actions stay normal size, but the "Showing 1 - 50..." both above and below the table contents and the table contents themselves should have `$font-size-sm`", and the rule ended up on the wrapper. `CardView` was already part of `DataTable` when that merged, and nothing in the PR mentions cards.

**Current example:** openedx/frontend-app-catalog#176 renders the same course card on a home page (no `DataTable`) and on a catalog page (`CardView`). Its author [found](https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4791976413) the badge and the footer date smaller on the catalog page and works around it with a class passed to `CardView`'s `className`:

```scss
.catalog-card-view {
  font-size: var(--pgn-typography-font-size-base);
}
```

**Where it hits:** a code search of the openedx org for `CardView` (default branches, 2026-12-04) finds four call sites on Paragon 23. Three have card text scaled by the wrapper, all of it percent-sized:

- openedx/frontend-app-catalog, the catalog page on `master`: [`Card.Footer`'s start date](https://github.com/openedx/frontend-app-catalog/blob/f96913aba7ec72e1686066d5655a73838bf30e51/src/generic/course-card/index.tsx#L64), rendered by [this `CardView`](https://github.com/openedx/frontend-app-catalog/blob/f96913aba7ec72e1686066d5655a73838bf30e51/src/slots/CourseCatalogDataTableSlots/CatalogDataTableCardViewSlot/index.tsx#L31).
- openedx/frontend-app-learning, the course-exit recommendations: [`Card.Footer`'s text](https://github.com/openedx/frontend-app-learning/blob/a40b7da88615ea7b5f831d3b7043eeea6b606a8f/src/courseware/course/course-exit/CourseRecommendations.jsx#L110), rendered by [this `CardView`](https://github.com/openedx/frontend-app-learning/blob/a40b7da88615ea7b5f831d3b7043eeea6b606a8f/src/courseware/course/course-exit/CourseRecommendations.jsx#L187).
- openedx/frontend-app-authoring, the files and videos tables: [the `Chip` label in `GalleryCard`](https://github.com/openedx/frontend-app-authoring/blob/475a3dff896fdcd5f66eb0395c8e3176ee92d016/src/files-and-videos/generic/table-components/GalleryCard.jsx#L82-L84), rendered by [this `CardView`](https://github.com/openedx/frontend-app-authoring/blob/475a3dff896fdcd5f66eb0395c8e3176ee92d016/src/files-and-videos/generic/FileTable.jsx#L292).

The fourth, [authoring's taxonomy list](https://github.com/openedx/frontend-app-authoring/blob/475a3dff896fdcd5f66eb0395c8e3176ee92d016/src/taxonomy/TaxonomyListPage.tsx#L216), has nothing scaled: `TaxonomyCard` pins its description at [`18px`](https://github.com/openedx/frontend-app-authoring/blob/475a3dff896fdcd5f66eb0395c8e3176ee92d016/src/taxonomy/taxonomy-card/TaxonomyCard.scss#L20). None of the four cards has text with no size of its own, which would inherit the wrapper's size as well, since `.pgn__card` sets no `font-size`.

**Release:** this is a `fix:` on `release-23.x`. It changes the rendered text size of existing `CardView` cards, so the PR includes before and after screenshots to show that the visual difference is small.

<details>
<summary> Claude Plan </summary>

**Fix: reset the font size in the card view.** Add `font-size: var(--pgn-typography-font-size-base)` to `.pgn__data-table-card-view` in `src/DataTable/index.scss`. Only text inside `CardView` changes; the table, the status lines, the footer and everything else in the wrapper keep the small size.

- Card text is pinned to the base size (`1.125rem` in the default theme) whatever the `DataTable` is nested in.
- Not chosen: moving `font-size` off `.pgn__data-table-wrapper` and onto the parts the #1009 review named (the table contents and the "Showing x of y" status text). `DataTable` renders its `children` inside the wrapper, so content a consumer puts there that is not under one of the selectors Paragon would name grows from 87.5% to 100%, and that content cannot be listed from Paragon.

The PR carries before and after screenshots of the `DataTable` docs page's table and card view examples, and its commit message says that card text in a `CardView` gets larger.

</details>
