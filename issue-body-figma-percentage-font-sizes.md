> [!NOTE]
> This issue was written by Claude (Claude Code) and reviewed before posting.

**Goal:** the Body/Small and Body/Extra Small text styles in Figma are the sizes that `.small` and `.x-small` render at in body text, 15.75px and 13.5px, so a design and its implementation agree.

**Why:** both sizes are percentages in Paragon's tokens, and the base font size is `1.125rem` (18px):

https://github.com/openedx/paragon/blob/e7bc5816ab20e41f76d1d02d3588ac72284118dd/tokens/src/core/global/typography.json#L32-L51

A percentage `font-size` is, in [MDN's words](https://developer.mozilla.org/en-US/docs/Web/CSS/font-size#values), "A positive `<percentage>` value, relative to the parent element's font size." In body text the parent is 18px, so `.small` is 15.75px and `.x-small` is 13.5px. The samples in the Body table of the [typography page](https://paragon-openedx.netlify.app/foundations/typography/) compute to exactly that.

The Figma styles carry 14px and 12px, which are the same two percentages taken against 16px:

| Figma style | Figma | Token | CSS in body text | Match |
|---|---|---|---|---|
| Body/Small | 14px | `typography.font.size.sm`, `87.5%` | 15.75px | no |
| Body/Extra Small | 12px | `typography.font.size.xs`, `75%` | 13.5px | no |
| Body/Micro | 11px | `typography.font.size.micro`, `.688rem` | 11px | yes |
| Heading/H5 | 14px | `typography.font.size.h5.base`, `.875rem` | 14px | yes |

The styles with fixed `rem` sizes agree; the two percentage ones do not. A design built with Body/Small or Body/Extra Small therefore renders 12.5% larger than its Figma shows when it is implemented with the class of the same name, and the spacing around the text was drawn for the smaller size. Seen while reviewing openedx/frontend-app-learning#2232, whose design sets a card's label in Body/Extra Small (12px); `.x-small` renders it at 13.5px.

**Recommendation:** change the Figma styles to the 18px base (Body/Small 15.75px, Body/Extra Small 13.5px), not the tokens. The CSS sizes are what every app renders today, so changing the tokens to match Figma would resize text everywhere.

<details>
<summary> Claude Plan </summary>

Where the Figma values were read: the [Pathways design file](https://www.figma.com/design/JlEMcenU1JwPsFTHAHDwR3/Pathways?node-id=2272-12444), where the four styles appear as shared styles (`💎 - Body/Small` and so on). They were not read in the [Paragon Figma library](https://www.figma.com/file/eGmDp94FlqEr4iSqy1Uc1K/Paragon-2021) itself, so the first step is to confirm the library has the same values. Body and Body/Large were not read in either file.

1. In the Figma library, confirm Body/Small is 14px and Body/Extra Small is 12px.
2. Set Body/Small to 15.75px and Body/Extra Small to 13.5px.
3. Check the remaining text styles against what the CSS renders. Computed from the samples on the typography page, at a desktop width:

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
