# Review: openedx/frontend-app-catalog#176 — feat: add pathway cards and badges [FC-0137]

https://github.com/openedx/frontend-app-catalog/pull/176

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

PR 4 in the stack split out of openedx/frontend-app-catalog#169 (rpenido, open-craft fork): #174, #175 and #185 are merged, this is next, then the drafts #177 and #178. Six commits on `master` at a734c56e18, head 71a7a32816, 28 files, +659/-118. All checks pass at the head; review decision empty.

What it does: adds `PathwayCard` (`src/generic/pathway-card`) and the `homePathwayCard.v1` slot, fills the `pathway` case of the `switch` in `CoursesList.tsx`, restyles `CourseCard` (a `Course` badge over the image, the org as small text above the title instead of a light badge), adds `src/generic/course-image` in place of `getFullImageUrl`, adds `pathwayDetailRole`, and rewords the home list's empty state to "No items available".

2026-12-01, effort opened and first pass (Claude's read of the whole diff at c35f8bfd52; nothing run, `npm ci` not done in the code worktree). Found, in order, entries 1 to 8: the pathway card cannot link at this head and still presents as clickable (1), and the tests mock the link into existence (2); `cards.scss` and two `:root` variables restate what Paragon has (3); every course card on every site changes look with no screenshot in the body (4); the `CoursesList` rename and the `HomeCoursesListSlot` identifier accepted for this PR on #174 are not here (5); the slot's props and missing README (6); `course-image` (7); the shared mock (8). Entry 9 is small things, parked. Entry 10 lists what was checked and is fine or already settled.

2026-12-01 21:01 UTC: Brian submitted a comment review at c35f8bfd52, https://github.com/openedx/frontend-app-catalog/pull/176#pullrequestreview-6139758200, written by him on GitHub with nothing drafted here. Body: "Overall this is looking pretty good! I left a couple comments. One about clickability and one about new tokens being added. I also see quite a bit of custom styling being added in this PR. I'm going to poke at the code a bit to see if I can reduce the amount of custom `css` needed and leave a comment with my findings." Two inline comments: the clickable `div` (entry 1) and the `--catalog-course-badge-*` variables against the learner-dashboard#879 answers (entry 3). 

2026-12-01 22:03 to 23:25 UTC: rpenido pushed three commits on top of c35f8bfd52, no rebase, and replied on both threads. d26963e687 makes `isClickable` follow the link (entry 1). 7e066819c0 drops the two `--catalog-course-badge-*` variables and `.course-card-badge` for `bg-light-500 text-dark-900` (entry 3). 71a7a32816 answers the review body's custom-CSS paragraph before Brian got to it: a new `CatalogCardBadge` component (`src/generic/catalog-card-badge`), `cards.scss` down to the badge's two offsets, the org line on `x-small font-weight-normal text-gray-700`. His comment (https://github.com/openedx/frontend-app-catalog/pull/176#issuecomment-7329328784) ends with a question for Brian: the org line's classes are now repeated inline in `PathwayCard` and `CourseCard`, "Do you think I should extract those as a component as well?" Neither thread is resolved.

2026-12-02, second pass at 71a7a32816 (Claude): read the three commits, then ran it. `npm ci` on Node 24.22.3; `npm run lint` exits 0 with one warning in `src/slots/CourseCatalogDataTableSlots/__tests__/slotContracts.test.tsx`, a file this PR does not touch; `npm run test` 45 suites, 452 tests pass. `npm run dev` with the body's demo patch applied compiles with no TypeScript errors, and the home page at http://apps.local.openedx.io:1998/catalog/ was loaded in headless Chrome (signed out) at 1440px and 400px. Observed: three course cards with a `Course` badge and two pathway cards (`Bootcamp`, `Tutorial`), each with org, title, count and start date. Both fixes hold in the page (entries 1 and 3). One thing changed that the commit message does not say: the org line is 13.5px where the removed rule had 11px (entry 3).

2026-12-02 17:28 UTC: Brian submitted a second comment review at 71a7a32816, https://github.com/openedx/frontend-app-catalog/pull/176#pullrequestreview-6153110532, written by him on GitHub with nothing drafted here. Body: thanks for the custom-CSS commit, "Overall the PR looks like it's really coming together! I left a few comments with (mostly design) questions.", then the answer to rpenido's extraction question: "I don't see too much benefit to extracting those styles as a component. If we really want to dive into consistency and reduce code duplication I could see making a new `CatalogCard` component that gets used by both `CourseCard` and `PathwayCard`, but that's totally up to you. I'm perfectly happy with having the 2 card components separate for this PR." Four inline comments: the header reordering and what a screen reader gets (entry 11), the `Course` badge on the placeholder (entry 12), `micro` for the org line and `position-absolute m-3` in place of the custom class and stylesheet (both entry 3). Review decision still empty. Six threads, none resolved; the two from the first review are outdated and answered in code (entries 1 and 3).

Waiting on rpenido, and on design for three of the four comments (whether the reordering is documented, the placeholder colour, the badge's padding and weight). The `course-card` classes turned out to be leftovers from #5's review and were not raised (entry 4). The dev server started for the second pass is no longer running; the code worktree has the demo patch and Brian's uncommitted `m-3` edit to `src/generic/catalog-card-badge/index.tsx`.

Still not raised with rpenido: what is left of the tests (2), what is left of 4 (the dropped `course-card` classes, no screenshot), the `CoursesList` rename (5), the slot props and README (6), `course-image` (7), the mock (8). The Course badge on every site is decided and not raised (entry 4).

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-01 | a734c56e18 | c35f8bfd52 | whole diff, PR body and all comments (no review threads exist); the #174, #175 and #185 review records; #169's body, comments and reviews; issues #152 and #153; ADR 0003; Paragon 23.23.0 and frontend-base 2.0.0-alpha.15 source read from the #183 worktree's `node_modules`; nothing run | comment review by Brian, https://github.com/openedx/frontend-app-catalog/pull/176#pullrequestreview-6139758200 (2026-12-01 21:01 UTC): two inline comments, entries 1 and 3; the body promises a follow-up comment on the custom CSS |
| 2026-12-02 | a734c56e18 | 71a7a32816 | `git diff c35f8bfd52..71a7a32816` (three commits, 7 files), both thread replies and rpenido's comment of 2026-12-01 23:25 UTC; `npm ci`, `npm run lint`, `npm run test`; `npm run dev` with the body's demo patch, home page loaded in headless Chrome at 1440px and 400px with computed styles read; later the same day the cards' accessibility tree, the badge's position under five class variants in LTR and RTL, #5's review for the `course-card` classes, issue #152's pictures | comment review by Brian, https://github.com/openedx/frontend-app-catalog/pull/176#pullrequestreview-6153110532 (2026-12-02 17:28 UTC): four inline comments, entries 3 (two), 11 and 12; the body answers rpenido's extraction question |
| 2026-12-04 | a734c56e18 | e739287ac6 | | |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. What is a pathway card at this head, when no route has `pathwayDetailRole`?

Status: posted https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4760674274; fixed in d26963e687 and seen fixed in the browser at 71a7a32816, thread not resolved (Brian's own comment, written on GitHub and submitted in his review of 2026-12-01 21:01 UTC, not drafted here; anchored on `src/generic/pathway-card/index.tsx` lines 43-48; it quotes the body's "non-clickable div" and links Paragon's `clickable` class and its `cursor: pointer` and box shadow at bef2e1461c; it does not mention `tabIndex`, the tests or #173)
Rests on: `src/generic/pathway-card/index.tsx`, `src/constants.ts`, `src/routes.tsx` at c35f8bfd52; `@openedx/frontend-base` 2.0.0-alpha.15 `dist/runtime/routing/utils.js` lines 74-81; `@openedx/paragon` 23.23.0 `src/Card/index.jsx` lines 36-43 and `src/Card/index.scss` lines 94-106

A focusable `div` with hover and focus styling that does nothing when clicked or activated. Not run; this is from the source.

- `src/routes.tsx` gives roles to three routes: `catalogRole`, `coursesRole`, `courseAboutRole`. `pathwayDetailRole` is declared in `src/constants.ts` line 5 and read only by `PathwayCard`.
- `resolveRouteByRole` returns `null` "when no app or external route provides the role", so `pathwayDetailUrl` is `undefined` and the card renders `as="div"` (`index.tsx` lines 37-44).
- The same card passes `isClickable={!isLoading}` (line 48). Paragon's `Card` turns that into the `clickable` class (pointer cursor, raised shadow on hover and focus) and `tabIndex={isClickable ? 0 : -1}`.

The body says "a pathway card renders as a non-clickable div instead of a broken link"; the `div` half is true and the non-clickable half is not. `CourseCard` has the same `as`/`isClickable` pair on master, but its role always resolves, so the pair never disagreed before.

Fixed, 2026-12-02 at 71a7a32816. d26963e687 changes the prop to `isClickable={!isLoading && Boolean(pathwayDetailUrl)}` and adds a test (`does not look clickable when the pathway detail route is missing`). rpenido's reply: "Fixed here: d26963e" (https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4762120605). In the running app both pathway cards are `<div class="d-flex pgn__card pgn__card-light card" tabindex="-1">` with no `href`, no `clickable` class and computed `cursor: auto`; the three course cards are `<a ... class="... clickable ..." tabindex="0">` with `cursor: pointer`. Hover was not exercised; the hover and focus rules hang off `.clickable`, which is absent.

The body names #173 as where the route lands. #173 is closed (draft, navinkarkera); the open draft with that title is #181. So merged alone, this PR renders pathway rows on the home page that lead nowhere until a draft outside this stack lands. Fix size if only the mismatch is addressed: one expression, `isClickable={!isLoading && !!pathwayDetailUrl}`.

### 2. Do the tests cover the state the app is in at this head?

Status: open; partly answered by d26963e687
Rests on: `src/generic/pathway-card/PathwayCard.test.tsx` at 71a7a32816; `src/home/HomePage.test.tsx`, `src/slots/HomePathwayCardSlot/index.test.tsx` at c35f8bfd52 (unchanged since)

At 71a7a32816: the card's own test now does. `does not look clickable when the pathway detail route is missing` has the mock return `undefined` once (the real function returns `null`; `?.url` treats both alike) and asserts the card is a `DIV` without the `clickable` class. It does not assert `tabindex`. What is left: `HomePage.test.tsx` still asserts one link per result with the mocked pathway URL, and the two "Bootcamp" assertions below are unchanged. The bullets that follow are the first pass's, at c35f8bfd52.

All from this change.

- `PathwayCard.test.tsx` lines 10-16 and `HomePage.test.tsx` lines 22-26 mock `resolveRouteByRole` to return `/catalog/pathways/<id>` for the pathway role. `HomePage.test.tsx` then asserts `getAllByRole('link')` has one entry per result, pathways included, and that each pathway `href` is that URL. No route in the app produces it (entry 1).
- The one test for the `div` branch passes `pathwayId={undefined}`. The branch the app takes today, a pathway id with a role that resolves to `null`, has no test, and nothing asserts on `isClickable` or `tabindex` for it.
- `does not render a badge when no category label is provided` asserts `queryByText('Bootcamp')` is absent in a render that never passes "Bootcamp"; it passes whether or not a badge renders. The loading test ends with the same assertion.

### 3. What does `cards.scss` add that Paragon does not already have?

Status: both halves of the first comment answered in code at 71a7a32816, thread not resolved; two more comments posted 2026-12-02 (`micro`, https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4771787229; `position-absolute m-3`, https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4773305827) and rpenido's extraction question answered in that review's body; waiting on rpenido and design. The `:root` variables half was posted https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4760823836 (Brian's own comment, written on GitHub and submitted in his review of 2026-12-01 21:01 UTC, not drafted here; anchored on `src/style.scss` lines 7-10; it recalls his colour-ownership question on openedx/frontend-app-learner-dashboard#879 and the two answers there, then states the trade-off as a fact with no ask: application-level tokens let a theme author change the catalog's badge without changing everything on `light-500` and `dark-900`, "but then the badges on learner dash wouldn't match"); the `cards.scss` half (`.catalog-card-org`, `.catalog-card-badge`, `.course-card-badge`) is open: the review body says Brian will try reducing the custom CSS himself and comment with what he finds
Rests on: `src/generic/cards.scss`, `src/style.scss`, `src/generic/course-card/index.tsx`, `src/generic/pathway-card/index.tsx` at c35f8bfd52; `@openedx/paragon` 23.23.0 `styles/scss/core/_utilities.scss` lines 24-32, `styles/css/core/variables.css` line 340, `styles/css/themes/light/variables.css` lines 705-708 and 984, `src/Card/CardImageCap.jsx`

Only the badge's position over the image. The rest restates Paragon. New in this change: `src/generic/cards.scss` (16 lines, three classes) and a `:root` block in `src/style.scss` declaring `--catalog-course-badge-background-color` and `--catalog-course-badge-color`.

- `.catalog-card-org` is `font-size: 11px; font-weight: 400; color: var(--pgn-color-gray-700)`. Paragon's `.micro` utility is `font-size: 0.688rem` (11.008px) with `font-weight: normal`, and `text-gray-700` is the colour.
- `.course-card-badge` reads the two new variables. `--catalog-course-badge-background-color` is `var(--pgn-color-light-500)`, and `--pgn-color-light-500` is `var(--pgn-color-light-base)`, which is also `--pgn-color-badge-bg-light`: the background `<Badge variant="light">` already has. The text is the literal `black`; the light variant's is `--pgn-color-badge-text-light` (`#454545`). On master the org was a `<Badge variant="light">`, so the variant was in use on this card.
- `.catalog-card-badge` is `top: 1rem; inset-inline-start: 1rem; font-weight: 400` on a `position-absolute` `Badge` rendered as a sibling of `Card.ImageCap`. `font-weight-normal` covers the weight. The offsets have no utility, and `Card.ImageCap` takes no children (it has `logoSrc` only), so a badge over the image cap is a real gap in Paragon.

The same badge in the sister PR needs no stylesheet. openedx/frontend-app-learner-dashboard#879 at d8e42cf31e, `src/containers/CourseCard/components/CourseHeaderActions.tsx` line 9: `<Badge className="p-1.5 text-dark-900 bg-light-500">` (read 2026-12-01). That is the product's fixed grey, changeable "through instance-level theming" by way of the Paragon tokens the utilities read (entry 4 has the decision). So the product decision explains the colours here, light/500 with black text, and does not need `--catalog-course-badge-*`: the two variables are a second, app-specific way to theme one badge, and the two apps would then theme the same "Course" badge differently.

At 71a7a32816 (2026-12-02), read and run:

- Variables: 7e066819c0 removes the `:root` block and `.course-card-badge`; the course badge is `className="bg-light-500 text-dark-900"`, the same pair as the dashboard PR. rpenido's reply: "I missed that. We had it in the dashboard before, and I didn't remove it here when we dropped it." (https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4762175375). In the page the badge computes to `rgb(225, 221, 219)` on `rgb(27, 44, 33)`: the text is now `dark-900` where the variable had the literal `black`.
- `cards.scss`: 71a7a32816 leaves `.catalog-card-badge { top: 1rem; inset-inline-start: 1rem; }` and nothing else, which is the part with no utility (Paragon 23.23.0's `dist/core.css` has no `.top-*`, `.start-*`, `.left-*` or `.inset-*` class). In the page every badge sits 16px in from the card's top and left, at 1440px and at 400px.
- New component: `src/generic/catalog-card-badge/index.tsx`, a Paragon `Badge` with `catalog-card-badge position-absolute py-1 px-2 font-weight-normal`, an optional `className`, and an inline `style` only when both `backgroundColor` and `textColor` are given. Both cards use it. Badges compute to 13.5px, weight 400, in both cards.
- Org line: `.catalog-card-org` became `x-small font-weight-normal text-gray-700` in both cards. `.x-small` is `font-size: 75%` of the parent, and the parent is `pgn__card-header-title-sm` at 18px, so the org computes to **13.5px**; the removed rule was `font-size: 11px`. Weight 400 and colour `rgb(69, 69, 69)` are as before. Swapping classes in the live page: `micro text-gray-700` computes to 11.008px, weight 400, the same colour, line-height 15.008px, and the card header is 6px shorter (100.8px against 106.8px); `font-weight-normal` adds nothing on top of `micro`. Whether the design wants 11px was not checked against the Figma; 11px is the author's own earlier value.
- rpenido's question (https://github.com/openedx/frontend-app-catalog/pull/176#issuecomment-7329328784): the org line's three classes are repeated in `PathwayCard` and `CourseCard`; extract a component as was done for the badge? Brian's to answer. Facts: it is one `div` with a class list and one text child, in two files; with `micro` it is two classes.

Can the last two declarations go too (Brian, 2026-12-02: "it seems like margin should work instead and then we might be able to drop the only .scss file this PR is adding", margin in place of the custom CSS, not in place of absolute)? Yes, in Chrome. Measured in the running page at 71a7a32816 by swapping classes on all five badges, at 1440px and 400px, with `<html dir>` set to `ltr` and to `rtl` (offsets are the badge's box from its card's top edge and inline-start edge):

| classes on the badge | top | inline-start |
|---|---|---|
| `catalog-card-badge position-absolute` (the PR) | 16px | 16px |
| `position-absolute` | 0 | 0 |
| `position-absolute m-2` | 8px | 8px |
| `position-absolute m-3` | 16px | 16px |
| neither (in flow) | 140px, under the image, full width; the card grows 21.5px | 0 |

Same numbers at both widths, and in `rtl` the inline-start edge is the right one for every row. So `position-absolute m-3` lands exactly where `top: 1rem; inset-inline-start: 1rem` does, and `cards.scss` and its `@use` in `style.scss` can go.

- Why it works: the card computes to `display: flex; flex-direction: column; position: relative`, and the badge is its direct child. With `top` and the inline offsets left `auto`, an absolutely positioned box sits at its static position, and CSS Flexible Box Layout Level 1, section 4.1 "Absolutely-Positioned Flex Children" (https://www.w3.org/TR/css-flexbox-1/#abspos-items, fetched 2026-12-02) says: "The cross-axis edges of the static-position rectangle of an absolutely-positioned child of a flex container are the content edges of the flex container. The main-axis edges of the static-position rectangle are where the margin edges of the child would be positioned if it were the sole flex item in the flex container". So it starts at the card's top inline-start corner whatever precedes it in the DOM, and its margin moves it in.
- What it rests on that the custom rule does not: the badge staying a direct child of an element that is a flex container. In a block container the static position would be under the image. Paragon's `Card` being a flex column is Bootstrap's `.card`.
- Absolute itself: the only way found to put the badge over the image. In flow it is a full-width row under the image. `Card.ImageCap` takes no children, so there is nothing of Paragon's to put it in.
- Not checked: Firefox and Safari. `CourseCard.test.tsx` asserts `toHaveClass('catalog-card-badge', ...)` and would change with it.
- Brian is trying this in the code worktree as this is written: `src/generic/catalog-card-badge/index.tsx` uncommitted, `'position-absolute m-2 py-1 px-2 font-weight-normal'`. `m-2` is 8px; `m-3` is the PR's 16px.

rpenido's extraction question, looked into 2026-12-02 at Brian's request (the answer is Brian's to give; nothing drafted):

- What is duplicated: one `div` with a class list and one text child, at `src/generic/course-card/index.tsx` line 63 and `src/generic/pathway-card/index.tsx` line 70. Three classes now; two (`micro text-gray-700`) if Brian's `micro` comment lands without the redundant `font-weight-normal`.
- What rpenido calls "inline styles" are Paragon utility classes, each already a named value in the design system. What can drift between the two files is which named size and colour was picked.
- The comparison rpenido draws, `CatalogCardBadge`: 35 lines, a Paragon `Badge`, four classes, and one piece of logic (the inline colours apply only when both are given). No test file of its own. If Brian's badge comment lands in full it is down to `position-absolute m-3` and that one condition.
- The org line is the smallest thing the two cards share. Also the same in both at 71a7a32816: the `Card`'s `as`/`to`/`className` and the copied Paragon TODO comment, `Card.ImageCap` with the same three props, the title's shape (org above name), the empty `Card.Section`, and the footer's start date (same message text under two ids, `getStartDateDisplay` imported across from `course-card/utils`; entry 9). A component for the org line leaves all of that as it is.
- Neither `CatalogCardBadge` nor an org component would be public: `src/generic/index.ts` exports `CourseCard` and `PathwayCard`, and the slots wrap whole cards.
- Paragon's `Card.Header` takes `title`, `subtitle`, `actions` and `size`; it has nothing for a line above the title, which is why the org sits inside `title`.
- The ways to answer: leave the two lines as they are; a component for the org line alone; a component for the title (org above name), which is the shared structure and not only the shared classes; or a shared frame for both cards, which is a refactor of its own and not this PR's.

- Decided (Brian, 2026-12-02), not raised again: no component for the org line. "if the goal is to reduce duplicated code then the real win would be a `CatalogCard` component that is used by both the pathway and course cards, def a nice-to-have and not needed for the PR". Said to rpenido in the body of Brian's review of 2026-12-02 17:28 UTC (https://github.com/openedx/frontend-app-catalog/pull/176#pullrequestreview-6153110532), which leaves the `CatalogCard` idea "totally up to you".

Brian's comments on this entry (his own, written on GitHub, not drafted here; submitted in his review of 2026-12-02 17:28 UTC at 71a7a32816, https://github.com/openedx/frontend-app-catalog/pull/176#pullrequestreview-6153110532):

- posted https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4771787229, `src/generic/course-card/index.tsx` line 63: "It looks like Figma has this as micro", a picture of the Figma, and a suggestion replacing the line with `<div className="micro font-weight-normal text-gray-700">{courseOrg}</div>`. Facts beside it: `font-weight-normal` adds nothing on top of `micro` (measured above); `src/generic/pathway-card/index.tsx` line 70 has the same three classes on `{org}` and the suggestion does not reach it.
- posted https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4773305827, `src/generic/catalog-card-badge/index.tsx` line 23: a suggestion replacing the class string with `'position-absolute m-3 py-1 px-2 font-weight-normal'` to drop the custom class and the `scss` file, then a question, with a before and after picture, of how much the custom padding and weight matter to design; without them the component needs only `position-absolute m-3`. Facts beside it: applying the suggestion alone leaves `src/generic/cards.scss`, `@use "./generic/cards";` at `src/style.scss` line 5, and `CourseCard.test.tsx` line 58, which asserts `toHaveClass('catalog-card-badge', ...)` and would fail. Paragon 23.23.0's badge defaults are `--pgn-spacing-badge-padding-y: 0.125rem`, `--pgn-spacing-badge-padding-x-base: 0.5rem` and bold; `px-2` is 0.5rem, the default, so the custom part is `py-1` (0.25rem against 0.125rem) and the weight. The dashboard PR's badge at its head 564e722838 is `p-1.5 text-dark-900 bg-light-500`: 6px all round and the default bold, so the two apps' `Course` badges already differ in padding and weight.

History: on #169 ChrisChV asked on `src/style.scss` "Why does the course badge have custom tokens, while the pathway badge doesn't (the default colors)?" (2026-10-14) and rpenido answered by adding pathway tokens too. Those went again when the pathway colours moved to the backend (commit c35f8bf here); the course pair stayed. Issue #152 says "Course badge has fixed color as seen in the design".

Not part of this entry: the inline `style` carrying `categoryBackgroundColor` and `categoryTextColor` on the pathway badge (entry 10).

### 4. What changes for a site that has no pathways?

Status: open
Rests on: `src/generic/course-card/index.tsx`, `src/home/components/courses-list/messages.ts`, `src/home/components/courses-list/CoursesList.tsx` at c35f8bfd52; the PR body; #169 body and kdmccormick's review of 2026-10-27; issue #152

Every course card, on the home page and the catalog page (`CourseCard` is shared), and the home list's empty state.

- A `Course` badge over the image, always. In #169 `ENABLE_PATHWAY_PILOT_UI` gated it ("verify that course cards no longer show the `Course` badge" with the flag off). kdmccormick asked for the flag to go so the app would "gracefully degrade to 'no pathways'"; this PR removes the flag and leaves the badge on for everyone. Issue #152 says "add badges to all cards".
  - Decided, not raised again here (Brian, 2026-12-01: "i think there was a product decision about that somewhere"; found the same day). Brian asked this exact question on openedx/frontend-app-learner-dashboard#879 on 2026-10-31, "This will show the "Course" badge on every course card for every learner, whether or not the site has any pathways. Is that intentional?" (https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4432047465). ChrisChV answered 2026-11-09: "Yes, it is intentional", with the Figma node https://www.figma.com/design/JlEMcenU1JwPsFTHAHDwR3/Pathways?node-id=2220-2065#1944424383 (https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4517898708). Brian resolved that thread on 2026-12-01. The first pass here called it undecided because it did not look at that review's record; the miss is Claude's.
  - Also decided there, the badge's colour and who owns it: ChrisChV on 2026-11-25 quoting the Figma, "Course badges are fixed. Every course card shows the same label, "Course," in the same grey. No author control over wording or colour. If someone wanted to change the colour, it is possible through instance-level theming." (https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4688343035), and cassiezamparini on 2026-11-26, "Yes, that's the idea for now" (https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4708895492). The Willow Pathways Decision Log, as quoted in that review's record on 2026-10-31 (Confluence, not re-read): "Courses use a fixed 'Course' badge with background colour #E1DDDB (light/500) and #000000 (black) text."
- The org moves from a light `Badge` under the course number to small grey text above the title, inside the `Card.Header` title; the course number becomes the whole subtitle.
  - Where the design comes from (looked up 2026-12-02 at Brian's question, "couldn't find a figma link so it's not clear why that change is happening"). Nothing written gives a reason, and no Figma link shows it. Issue #152 has two pictures that disagree. The body's (navinkarkera, 2026-08-26) has the org as a grey badge under the course number or the count, which is master's layout, with a purple `Course` badge. rpenido's comment of 2026-10-07 is "TODO: Update image" with a second picture (https://github.com/openedx/frontend-app-catalog/issues/152#issuecomment-6043923949): the org as small grey text above the title, no org badge, a grey `Course` badge, and a list icon beside the count. The issue body was never updated with it. The code followed five days later: f3a45e5 (rpenido, 2026-10-12, "fix: mock results and card design", on the #169-era branches) is the first commit with `catalog-card-org`. Issue #153's body links the Figma for the Explore page (https://www.figma.com/design/JlEMcenU1JwPsFTHAHDwR3/Pathways?node-id=1945-2685) and its screenshot still has the org badge. The PR bodies and all comments on #148 and #169 were searched for "figma", "org" and "badge": no reason given, no link. The Figma itself was not opened. In the second picture the org is visibly smaller than the count line below the title, which fits 11px better than the 13.5px at 71a7a32816 (entry 3); that is a reading of a 992px-wide picture, not a measurement.
- The card's `course-card` and `course-card-desktop` classes are removed. No stylesheet in `src` targets them at a734c56e18, so nothing in the app changes, but a theme could have. The body does not mention it.
  - Were they ever used (Brian's question, 2026-12-02)? Not by anything that can be searched. They arrived in 2552216 ("feat: [FC-86] created course list for Catalog page (#5)", Peter Kulko, 2025-06-23) as `className={`course-card ${isExtraSmall ? 'w-100' : 'course-card-desktop'}`}`; that commit adds no stylesheet. `git log --all -G'\.course-card(-desktop)?[^-a-zA-Z]' -- '*.scss' '*.css'` is empty: no stylesheet on any ref of this repo has selected either class. No test or script selects by them (the tests use `data-testid="course-card"`, which stays). Paragon 23.23.0's `dist/*.css` and frontend-base 2.0.0-alpha.15's `dist` have no rule for them. GitHub code search for `course-card-desktop` under `openedx` returns this one file; GitHub-wide it returns two unrelated projects. rpenido removed them once before, in d9c9f80 (2026-10-17, "fix: remove unused css classes", on the #169-era branches). What cannot be seen: an operator's own theme or brand package selecting `.course-card`. Code search covers default branches of public repositories only.
  - Why they exist (Brian, 2026-12-02: "maybe they're just leftover from before a PR got refactored to not use them"; confirmed the same day). They are leftovers from #5's own review. Until its commit 13a9d86fe5 ("refactor: removed unnecessary styles, updated frontend-platform version", 2025-06-16) the PR had `src/generic/course-card/index.scss`, 32 lines under `.course-card.pgn__card`, with `&.course-card-desktop { width: var(--catalog-generic-course-card-desktop-width, 24.75rem); }` and overrides of the card's image cap, header and footer. Brian's review threads on that file led to its removal: hardcoded values (https://github.com/openedx/frontend-app-catalog/pull/5#discussion_r2143281595), the image height restating `--pgn-size-card-image-vertical-max-height` (https://github.com/openedx/frontend-app-catalog/pull/5#discussion_r2145358752, answered "No, removed"), and the width variable costing theme authors work (https://github.com/openedx/frontend-app-catalog/pull/5#discussion_r2145392255, answered "Since we are using CardGrid, which is responsible for displaying the grid, I removed the unnecessary style changes."). That commit deleted the stylesheet and left the two class names in `index.tsx`; the squash merge 2552216 carried them to master with nothing selecting them. Correction to the bullet above: "no stylesheet on any ref" was run against the refs fetched into the code worktree, which do not include #5's pre-squash commits; the accurate statement is that no stylesheet on master, at any commit, has selected either class.
- The empty state changes from "No courses available" to "No items available", with new message ids (`category.catalog.alert.no-items-available`, `...-message`) replacing the old. The text changed, so new ids are right; the old translations are dropped.

The body lists the badge, the header and the empty state. It has no screenshot, before or after; #169's body has two, taken before the split.

### 5. Is the `CoursesList` rename that was deferred to this PR here?

Status: open
Rests on: `src/home/components/courses-list/CoursesList.tsx`, `src/slots/HomeCoursesListSlot/` at c35f8bfd52 (neither file renamed, the slot directory not in the diff); the #174 review's entry 4 and Brian's review body there (https://github.com/openedx/frontend-app-catalog/pull/174#pullrequestreview-5803908229)

No. On #174 rpenido kept `CoursesList` because it rendered course cards only and offered `CatalogList` in #176 "if you think it is worth the churn". Brian's posted answer (2026-11-06): "Great call on `CoursesList`! I 100% agree waiting for #176 makes sense there." The ledger there adds that `HomeCoursesListSlot` goes with it, as a new identifier wrapping the old.

At this head `CoursesList` renders pathway cards, and the component, its directory `courses-list`, its locals (`maxCourses`, `isCoursesLoading`, `isCoursesError`), `data-testid="courses-list"` and the slot `homeCoursesList.v1` keep their names. The body's line is "The home course list dispatches mixed results to the course or pathway card slot" and does not mention the rename. Whether the `HomeCoursesListSlot` half was ever said to rpenido on GitHub was not checked.

### 6. Is `homePathwayCard.v1`'s contract what it should be?

Status: open
Rests on: `src/slots/HomePathwayCardSlot/index.tsx`, `src/generic/pathway-card/{index.tsx,types.ts}`, `src/slots/README.md`, `src/index.ts` at c35f8bfd52; `src/slots/HomeCourseCardSlot/` for the sibling shape; ADR 0003 "Category registry" and "Payloads"

Fine on the rules: a new `v1` id with no `idAliases`, rendered once per pathway row with the card as default content, props type exported from `src/index.ts`, same flattened shape as `HomeCourseCardSlot`. Three things to look at:

- `category` is a slot prop and a `PathwayCardProps` member that `PathwayCard` never reads; only `categoryLabel` and the colour pair are used. It may be wanted for a widget to match on the slug; nothing says so.
- `HomePathwayCardSlotProps` and `PathwayCardProps` are the same twelve optional fields declared twice. `HomeCourseCardSlotProps` and `CourseCardProps` are duplicated the same way on master.
- All four category props are optional and the card guards `(categoryLabel || '').trim()`, while `PathwayData` and the ADR make them required. The #175 review's entry 10 noted that with the fields required the card's empty-label branch "has nothing to guard".
- `src/slots/README.md` gains a link to `./HomePathwayCardSlot/`, and that directory has `index.tsx` and `index.test.tsx` only. `HomeCourseCardSlot` has a `README.md` and `images/`. The draft #178 ("docs: document pathway card slots") presumably carries it; not read.

### 7. `src/generic/course-image`: what is new behaviour, and what has no reader?

Status: the absolute-URL branch is pending https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4801272237 (Brian's own comment, written on GitHub on 2026-12-04 14:42 UTC, not drafted here; in his pending review 6190911592 at e739287ac6, not submitted; anchored on `src/generic/course-image/index.ts` lines 13 to 31, the docblock and `resolveImageUrl`). It links master's `getFullImageUrl` (`src/generic/course-card/utils.ts#L6-L14` at f96913a, the docblock and the function; first written as `#L7-L15` and corrected by Brian in place the same day), says it "didn't include absolute URL support", and asks for the support as a separate `feat:` PR: "I'm not outright opposed to adding absolute URL support, and I recognize from a LOC perspective it's fairly minimal, but it feels unrelated to this feature. I'd much prefer to have that as a separate `feat:` PR so we have clear record/history of when/why it was added." The rest of the entry is open and not raised: the missing-path change, `onImageLoadError` with no reader, the module's name
Rests on: `src/generic/course-image/index.ts` and its test, `src/generic/course-card/utils.ts`, `src/course-about/course-intro/course-media/CourseMedia.tsx`, `src/slots/CourseAboutCourseImageSlot/index.tsx` at c35f8bfd52

- `onImageLoadError` (lines 41-47) is exported and has no importer outside its own test. The body says the helper is "taken from #173 so that PR can rebase on top of this stack with minimal conflicts"; #173 is closed. Same shape as `PathwayCardProps` on #175 (comment 5 there: wait until something uses it).
- `resolveImageUrl` is not `getFullImageUrl` renamed. Two changes for `CourseCard`: an absolute `http(s)` URL is returned as is (master prefixed `lmsBaseUrl` to everything), and a missing path returns the placeholder where master returned `''`. Both look like improvements; the body describes the module as "replacing `getFullImageUrl`".
- The module is named `course-image` and its first non-course reader is `PathwayCard`; `IMAGE_PLACEHOLDER` is `no-course-image.svg`. Brian's principle on #174: things that are not course-specific do not get course names.
- The two existing copies of this logic are untouched: `CourseMedia.tsx` line 17 builds the URL by hand and `CourseAboutCourseImageSlot` line 23 sets the placeholder in its own `onError`. Pre-existing, not this PR's to fix; it is where `onImageLoadError` would have a reader.
- Brian, 2026-12-04, on the absolute-URL branch of `resolveImageUrl` (lines 26-28): "a sprouted feature masquerading as a bugfix hiding in this PR". He came to it from the four `getFullImageUrl` tests removed from `src/generic/course-card/__tests__/utils.test.ts`: the prefixing case carried over to `courseImage.test.ts` (line 16, with a literal path), the three empty-path cases became one that expects the placeholder instead of `''` (line 10), and the absolute-URL case is new (line 22). What the PR offers for the branch, read at 71a7a32816 (the two commits since, 3d3fcd3135 and e739287ac6, touch none of these files by their file lists): the module arrives in 143557d, `feat: add pathway card and catalog card badges`, whose message has no body; the PR body says only "replacing `getFullImageUrl`" and that the helper is "taken from #173", which is closed (navinkarkera, 2026-11-02) and whose body does not mention image URLs. Every `imageUrl` in `src/__mocks__` at that head is site-relative, course and pathway alike, so the only absolute URL the branch ever sees is the `cdn.example.com` one in its own test. Its two callers are `CourseCard` (line 49) and `PathwayCard` (line 55). Not checked: whether the platform's search endpoint can return an absolute `image_url` on any configuration.

### 8. Do course-only tests change because of the pathway rows?

Status: open
Rests on: `src/__mocks__/catalogSearch.ts`, `src/catalog/CatalogPage.test.tsx`, `src/catalog/__tests__/utils.test.ts` at c35f8bfd52; #175 comment 3 (https://github.com/openedx/frontend-app-catalog/pull/175#discussion_r4496568957)

Yes. `mockPathwayResults` is added beside `mockCourseResults` as that comment described, and then both go into the shared `mockCatalogSearchResponse` (`results`, `total`, the `language` and `org` facet counts). Three `Showing 1 - 3` assertions in `CatalogPage.test.tsx` become `1 - 5` and three facet counts in `catalog/__tests__/utils.test.ts` change, in files this PR otherwise has no reason to touch. The comment on #175 said "the tests that only care about courses don't have to change". Small; a separate mixed response would avoid it.

### 9. Small things, held for a quality pass

Status: parked
Rests on: the files named in each bullet at c35f8bfd52

All from this change.

- `generic.pathway-card.start-date` ("Starts: {startDate}") duplicates `generic.course-card.start-date`, and `PathwayCard` imports `getStartDateDisplay` from `../course-card/utils`.
- The pathway count message is "{count} Courses" and the prop is `itemCount` (ADR: `item_count`). Whether a pathway item is always a course was not checked.
- `CourseCard` hides its badge while loading; `PathwayCard` does not.
- The Paragon-issue TODO comment on `d-flex` is copied into `PathwayCard`.
- `PathwayCard` mixes `FormattedMessage` and `intl.formatMessage`.
- `PathwayCard.test.tsx`: `document.querySelectorAll('.react-loading-skeleton')`, and one test asserting both the singular label and the link.
- `HomePage.test.tsx`: `renders course cards with correct links` now covers pathway links too.
- The doc comments in `course-image/index.ts` are long for what they explain; the one on `onImageLoadError` is hard to follow.
- At 71a7a32816 the course and pathway badges keep Paragon's default `badge-primary` class under the overriding utilities and inline style; the dashboard PR's badge does the same.
- rpenido's comment cites 6619b49 for the custom-CSS commit; the commit on the branch is 71a7a32816.
- The body now says "Review the 6 commits here"; it still says pathway cards render "as a non-clickable div" (true at this head) and cites #173, closed. #148, the original of this work (navinkarkera), is still open and not a draft.

### 10. Checked and fine, or settled before this review

Status: resolved, no comment
Rests on: the diff at c35f8bfd52; the #175 review's entries 8, 9 and 10; the #174 review's entry 13

- The pathway badge takes `categoryBackgroundColor` and `categoryTextColor` through an inline `style`. Decided (Brian, 2026-11-23, on openedx/frontend-app-learner-dashboard#879): a colour the operator configures on the backend and the app applies inline is a "who controls it" matter, not a theme-author cost. The contrast question stays on that PR (Brian, 2026-11-16, #174 entry 13). Not raised here.
- The colour pair being required: settled on #174 (entry 13). Not raised here.
- `CoursesList` fills the `pathway` case of the `switch` #175 asked for; `course` and `default` still render the course card.
- `PathwayCardProps` arrives here with its first reader, as #175 comment 5 asked.
- The slot is new, has no `idAliases`, and its props type is exported.
- CI at 71a7a32816: test, commitlint, version-check, cla and both codecov checks pass (read once, 2026-12-02). Locally at the same head: `npm run lint` exits 0, `npm run test` 452 pass.

### 11. Does moving the org above the title change what a screen reader gets?

Status: posted https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4771370611 (Brian's own comment, written on GitHub and submitted in his review of 2026-12-02 17:28 UTC at 71a7a32816, not drafted here; as submitted its last line reads "investigate any potential usability hit for screen reader users"; anchored on `src/generic/course-card/index.tsx` lines 60-69, the `Card.Header` block; it shows the header before and after, asks whether the reordering and the move out of a `Badge` were "intentional based on the Figma" and whether "that decision [is] documented somewhere", then says the reading order goes from Name, Number, Org to Org, Name, Number, that a learner now passes card type and org before the course name, that he will not block on it, and that an issue to investigate is probably worth making; edited the same day to add "It's also possible this isn't an issue because the image cap comes first and has `${courseName} ${courseNumber}` as the alt text.")
Rests on: `src/generic/course-card/index.tsx` at 71a7a32816 and at a734c56e18; the running app at 71a7a32816 (Chrome's accessibility tree, read 2026-12-02; no screen reader was run, and master was not run)

It changes the middle of what is read, not the start. `Card.ImageCap` is the card's first child on master and here, with `srcAlt={`${courseName} ${courseNumber}`}` unchanged, so the image's alt text comes before everything else in both.

- At 71a7a32816, from the running page: the first course card is one link whose computed name is "Test course 1 123 Course OpenEdx Test course 1 123 Starts: Winter 2025". Children in order: image "Test course 1 123", "Course", "OpenEdx", "Test course 1", "123", "Starts: Winter 2025".
- On master, from the source (not run): image alt "name number", then the title (name), then the subtitle (number, then the org `Badge`), then the footer. So "Test course 1 123 Test course 1 123 OpenEdx Starts: Winter 2025".
- So the name and number are announced first in both, by way of the alt text, and twice in both. What this PR adds is "Course" and the org between the alt text and the visible title, and the org moves from after the number to before the name.
- The title is a `div` (`pgn__card-header-title-sm`), not a heading, on master and here; the org is a `div` inside it.
- The pathway card has the same order (image "Full Stack Web Development", "Bootcamp", "dev", the name, "12 Courses", the start date) and is new, so nothing regresses there. It is not a link at this head, so it has no single computed name.

Where the reordering comes from: entry 4, the picture in rpenido's comment on #152; no Figma link or written reason was found.

### 12. Can the `Course` badge be seen on the placeholder image?

Status: posted https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4771600766 (Brian's own comment, written on GitHub and submitted in his review of 2026-12-02 17:28 UTC at 71a7a32816, not drafted here; anchored on `src/generic/course-card/index.tsx` line 56, the badge's `className="bg-light-500 text-dark-900"`; a Figma and This PR picture side by side; it says the Figma seems to assume a different placeholder colour and the badge blends into the placeholder here, that changing the badge colours would stop them matching other MFEs, and that changing the placeholder looks like the only real option, "but I'd like to hear from design on that one")
Rests on: `src/assets/images/no-course-image.svg`, `src/generic/course-image/index.ts`, `src/generic/course-card/index.tsx` at 71a7a32816; the running app at 71a7a32816

Its background cannot. The two colours are the same value.

- `no-course-image.svg` fills its whole area with `#E1DDDB`. The badge's `bg-light-500` computes to `rgb(225, 221, 219)` in the page, which is `#E1DDDB`. Only the badge's text shows.
- The placeholder is not from this PR: it arrived in 32e3438 ("Home page banner section (#7)", 2025-09-04) and this PR does not change it. The badge is what is new. The same file is also the course about page's placeholder (`CourseMedia.tsx`, `CourseAboutCourseImageSlot`), so changing it changes that page too.
- It shows only where a course or pathway has no image or the image fails to load. In the demo all five cards fall back, because the mock's image paths do not exist on the LMS.
- "Other MFEs": checked for one, openedx/frontend-app-learner-dashboard#879 (`bg-light-500`, `text-dark-900`; entry 3). No other app was checked.

