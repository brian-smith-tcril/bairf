> [!NOTE]
> This issue was written by Claude (Claude Code) and reviewed before posting.

**Goal:** the Body/Small and Body/Extra Small text styles in Figma are the sizes that `.small` and `.x-small` render at in body text, 15.75px and 13.5px, so a design and its implementation agree.

**Why:** both sizes are percentages in Paragon's tokens, and the base font size is `1.125rem` (18px):

https://github.com/openedx/paragon/blob/e7bc5816ab20e41f76d1d02d3588ac72284118dd/tokens/src/core/global/typography.json#L32-L51

A percentage `font-size` is, in [MDN's words](https://developer.mozilla.org/en-US/docs/Web/CSS/font-size#values), "A positive `<percentage>` value, relative to the parent element's font size." In body text the parent is 18px, so `.small` is 15.75px and `.x-small` is 13.5px. The samples in the Body table of the [typography page](https://paragon-openedx.netlify.app/foundations/typography/) compute to exactly that.

The shared Figma library, the [Open edX Paragon Design System](https://www.figma.com/community/file/1613557968143483477/open-edx-paragon-design-system-v-alpha-0-1) community file, has the same base as the CSS, but its two smaller styles are not those percentages of it:

| Figma style | Figma, size / line height | Token | CSS in body text, size / line height | Match |
|---|---|---|---|---|
| Body/Default | 18px / 28px | `typography.font.size.base`, `1.125rem` | 18px / 28px | yes |
| Body/Small | 14px / 24px | `typography.font.size.sm`, `87.5%` | 15.75px / 24.5px | no |
| Body/Extra Small | 12px / 20px | `typography.font.size.xs`, `75%` | 13.5px / 21px | no |
| Body/Micro | 11px / 15px | `typography.font.size.micro`, `.688rem` | 11px / 15px | yes |

The two styles with fixed `rem` sizes agree with the CSS; the two percentage ones do not. 14px and 12px are what 87.5% and 75% give against 16px; against the library's own Body/Default they are 77.8% and 66.7%.

A design built with Body/Small or Body/Extra Small therefore renders 12.5% larger than its Figma shows when it is implemented with the class of the same name, and the spacing around the text was drawn for the smaller size. Seen while reviewing openedx/frontend-app-learning#2232, whose design sets a card's label in Body/Extra Small (12px); `.x-small` renders it at 13.5px.

**Recommendation:** change the two Figma styles to the tokens' percentages of the 18px base (Body/Small 15.75px on a 24.5px line, Body/Extra Small 13.5px on a 21px line), not the tokens. The CSS sizes are what every app renders today, so changing the tokens to match Figma would resize text everywhere.

<details>
<summary> Claude Plan </summary>

Where the values come from:

- Figma: the four styles in the table, read with "Copy as CSS" from the library file's text layers that use them (`💎 - Body/Default`, `💎 - Body/Small`, `💎 - Body/Extra Small`, `💎 - Body/Micro`). Body/Large and the heading styles were not read.
- CSS: computed font size and line height of a `p` with each class directly in `body`, in an app on Paragon 23.24.0. `.small` and `.x-small` set no line height of their own, so they take the base's `1.5556`.

1. Set Body/Small to 15.75px on a 24.5px line and Body/Extra Small to 13.5px on a 21px line.
2. Check the remaining text styles against what the CSS renders. Computed from the samples on the typography page, at a desktop width:

   | Class | Computed size |
   |---|---|
   | `.lead` | 22.5px |
   | body text | 18px |
   | `.small` | 15.75px |
   | `.x-small` | 13.5px |
   | `.micro` | 11px |
   | `.h1` | 40px |
   | `.h2` | 32px |
   | `.h3` | 22px |
   | `.h4` | 18px |
   | `.h5` | 14px |
   | `.h6` | 12px |

Considered and not recommended: giving the two tokens fixed sizes (`.875rem` and `.75rem`) so that the CSS matches Figma. It would shrink every `.small` and `.x-small` text, and every component whose size comes from those tokens, in every app.

One thing a fixed number in Figma cannot show: because the sizes are percentages, they compound when nested. `.x-small` inside a `.small` parent is 11.8px, not 13.5px (#4594 was a case of this). The Figma values can only match the un-nested case.

</details>
