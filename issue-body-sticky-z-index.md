> [!NOTE]
> This issue was written by Claude (Claude Code) and reviewed before posting.

**Goal:** a `Sticky` stays on top of the content that scrolls past it, without its consumer adding a `z-index`.

**Why:** `Sticky`'s stylesheet makes the element `position: sticky` and sets no `z-index`:

https://github.com/openedx/paragon/blob/a14ebee1c7fbfb33a3ba5a718cfc05670fe055dc/src/Sticky/index.scss#L13-L16

Content that is positioned and comes after the `Sticky` in the document is painted over it. Paragon's own `Card` is such content, because `.card` is `position: relative`:

https://github.com/openedx/paragon/blob/a14ebee1c7fbfb33a3ba5a718cfc05670fe055dc/src/Card/card-bootstrap.scss#L1-L9

So a list of cards under a `Sticky` heading scrolls over the heading, not under it. The component's [documentation](https://github.com/openedx/paragon/blob/a14ebee1c7fbfb33a3ba5a718cfc05670fe055dc/src/Sticky/README.md?plain=1#L14) describes it this way:

> Makes elements remain at the top or bottom of the viewport, like a sticky navbar.

Its examples put a plain coloured `div` in a `Sticky` with nothing positioned scrolling past, so the page does not show the problem.

**To reproduce:**

```jsx
<div style={{ height: '300px', overflow: 'auto', border: '2px dashed grey' }}>
  <Sticky className="bg-white p-3">Sticky heading</Sticky>
  {[1, 2, 3, 4].map((n) => (
    <Card key={n} className="m-3">
      <Card.Header title={`Card ${n}`} />
      <Card.Section>Scrolls under the sticky heading.</Card.Section>
    </Card>
  ))}
</div>
```

Scroll the box until "Card 1" reaches its top edge. Rendered with `@openedx/paragon` 23.23.0 in headless Chrome 158, the card covers "Sticky heading": of 30 points sampled across the sticky element's box, a card is the topmost element at 24. With `.pgn__sticky { z-index: var(--pgn-elevation-zindex-sticky); }` added to the page, the sticky element is the topmost element at all 30.

| As it is | With the sticky `z-index` |
| - | - |
| <img width="1000" height="316" alt="sticky-harness-as-is" src="https://github.com/user-attachments/assets/0f67de0d-96bb-4282-b365-5abbd7cab9e6" /> | <img width="1000" height="316" alt="sticky-harness-with-token" src="https://github.com/user-attachments/assets/f65a81e1-6c15-4cc5-b7f4-455d22422fcf" /> |

**Paragon already has the value.** There is a token for it, `--pgn-elevation-zindex-sticky`:

https://github.com/openedx/paragon/blob/a14ebee1c7fbfb33a3ba5a718cfc05670fe055dc/tokens/src/core/global/elevation.json#L49-L53

Bootstrap's `sticky-top` utility, which Paragon ships through [`styles/scss/core/_utilities.scss`](https://github.com/openedx/paragon/blob/a14ebee1c7fbfb33a3ba5a718cfc05670fe055dc/styles/scss/core/_utilities.scss#L12), uses it:

https://github.com/twbs/bootstrap/blob/v4.6.2/scss/utilities/_position.scss#L26-L32

`Sticky` builds classes of its own (`pgn__sticky`, then `pgn__sticky-top` or `pgn__sticky-bottom` from its `position` prop) and never gets that rule.

**History:** `Sticky` was added in #1096 (released in 19.8.0) without a `z-index`, and neither its description nor its review mentions stacking. No commit since has added or removed a `z-index` under `src/Sticky`. Two weeks later, #1172 made the docs site's header sticky with the `sticky-top` utility, not the component.

**Current example:** openedx/frontend-app-learner-dashboard#878 puts a section heading in a `Sticky` above a list of course cards and sets a `z-index` of its own on the class it passes:

https://github.com/openedx/frontend-app-learner-dashboard/blob/adff1ce5dc68733efe41bdd1c787f8ae2dbda7f0/src/containers/CoursesPanel/index.scss#L8

Without that declaration the course cards are painted over the stuck heading.

**Where it hits:** a code search of the openedx org for `<Sticky` and for `pgn__sticky` (default branches, 2026-12-07) finds the component used only in this repository: the docs site's table of contents and menu columns ([`AutoToc.tsx`](https://github.com/openedx/paragon/blob/a14ebee1c7fbfb33a3ba5a718cfc05670fe055dc/www/src/components/AutoToc.tsx#L110), [`PageLayout.tsx`](https://github.com/openedx/paragon/blob/a14ebee1c7fbfb33a3ba5a718cfc05670fe055dc/www/src/components/PageLayout.tsx#L76), [`Toc.tsx`](https://github.com/openedx/paragon/blob/a14ebee1c7fbfb33a3ba5a718cfc05670fe055dc/www/src/components/Toc.tsx#L57)). The search finds no application using it on a default branch.

**Release:** this is a `fix:` on `release-23.x`. It changes how every existing `Sticky` stacks: the element is painted above positioned content around it where today that content is painted above the element.

<details>
<summary> Claude Plan </summary>

**Fix: give `.pgn__sticky` the sticky `z-index`.** Add `z-index: var(--pgn-elevation-zindex-sticky)` to `.pgn__sticky` in `src/Sticky/index.scss`, so it applies to `position="top"` and `position="bottom"` alike.

- The value is the one `sticky-top` already uses: 1020, above `--pgn-elevation-dropdown-zindex` (1000) and below `--pgn-elevation-zindex-fixed` (1030) and the sheet, modal, popover and tooltip levels.
- A consumer that sets a `z-index` through a single class in `className` has the same specificity as `.pgn__sticky`, so stylesheet order decides which applies. The PR says so.
- The docs site's three uses stay under its header by the values: the header is at `--pgn-www-zindex-header`, 2500.
- Docs: add an example to `src/Sticky/README.md` with cards scrolling under a `Sticky` (the snippet above), so the page shows the case.
- Not chosen: having the component add the `sticky-top` utility class. The utility exists for the top position only (Bootstrap 4.6 has no `sticky-bottom`), and it repeats `position` and `top`, which the component already sets.
- Not chosen: leaving the `z-index` to consumers and documenting that. Each consumer then picks a number of its own, as openedx/frontend-app-learner-dashboard#878 did, with no relation to Paragon's levels.

</details>
