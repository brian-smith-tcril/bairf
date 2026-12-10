> [!NOTE]
> This issue was written by Claude (Claude Code) and reviewed before posting.

**Goal:** no text on the home page or the catalog page says "course" where what it describes can be a course or a pathway.

**Why:** the catalog search returns courses and pathways. On `master` the home page list already renders both:

https://github.com/openedx/frontend-app-catalog/blob/73d4028294b55e34b7cfed7bf2882a5e4cd38bc2/src/home/components/catalog-list/CatalogList.tsx#L97-L105

#177 does the same for the catalog page, and changes three strings to match: the page heading and the anonymous header link go from "Explore courses" to "Explore", and the empty state goes from "No courses available" to "No items available". Four messages around them still say "course". None of them is touched by #177.

The catalog page's document title, "Courses | {siteName}":

https://github.com/openedx/frontend-app-catalog/blob/73d4028294b55e34b7cfed7bf2882a5e4cd38bc2/src/catalog/messages.ts#L4-L8

The catalog page's search placeholder, "Search for a course":

https://github.com/openedx/frontend-app-catalog/blob/73d4028294b55e34b7cfed7bf2882a5e4cd38bc2/src/catalog/messages.ts#L29-L33

The home page banner's search placeholder, "Search for a course". Submitting that field opens the catalog page with the query:

https://github.com/openedx/frontend-app-catalog/blob/73d4028294b55e34b7cfed7bf2882a5e4cd38bc2/src/home/components/home-banner/messages.ts#L14-L18

The button under the home page list, "View all courses", which opens the catalog page:

https://github.com/openedx/frontend-app-catalog/blob/73d4028294b55e34b7cfed7bf2882a5e4cd38bc2/src/home/components/catalog-list/messages.ts#L19-L23

Follow-up from the review of #177.

<details>
<summary> Claude Plan </summary>

**Change the text of the four messages so each covers courses and pathways.**

- The replacement text for each is not chosen here. For reference, #177's choices for the strings beside them are "Explore" and "No items available".
- Each id changes with its text, as #177 does (`category.catalog.explore-courses` becomes `category.catalog.explore`), so a translation of the old text is not shown for the new one.
- Three of the descriptions name courses too and follow the text: "Document title for the courses listing page.", "Placeholder text inside the course search input field." and "Label for the button that redirect to courses page."
- No test file contains any of the four texts as a literal. `CatalogPage.test.tsx`, `HomeBanner.test.tsx` and `CatalogList.test.tsx` read `messages.pageTitle`, `messages.searchPlaceholder` and `messages.viewAllCoursesButton` through `.defaultMessage`, so they change only if a message key is renamed.

</details>
