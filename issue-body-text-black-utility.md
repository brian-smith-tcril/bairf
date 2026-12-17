> [!NOTE]
> This issue was written by Claude (Claude Code) and reviewed before posting.

**Goal:** a `text-black` utility class whose color is the theme's black, `var(--pgn-color-black)`, so that an app can say "this text is whatever the Paragon theme defines as black".

**Why:** Paragon has the variable and no class for it. The light theme defines black:

https://github.com/openedx/paragon/blob/e7bc5816ab20e41f76d1d02d3588ac72284118dd/tokens/src/themes/light/global/color.json#L9-L13

The text color utilities have `text-white`, and nothing for black except `text-black-50`, which is black at 50% opacity:

https://github.com/openedx/paragon/blob/e7bc5816ab20e41f76d1d02d3588ac72284118dd/styles/scss/core/bootstrap-override/utilities/_text.scss#L44-L52

Plain text is not black either. Paragon sets the base text color to `gray-700`:

https://github.com/openedx/paragon/blob/e7bc5816ab20e41f76d1d02d3588ac72284118dd/tokens/src/themes/light/components/general/body.json#L4-L6

So text with no class is `#454545`, and the darkest neutral text class is `text-gray-900`, `#212529`.

How it came up: while reviewing openedx/frontend-app-learning#2232, an agent (Claude) was rebuilding a card to match its Figma. The Figma has a line of text in hardcoded hex black, `#000000`, next to a line in gray. With no `text-black` to use, the agent reached for `text-gray-900`, because it was the darkest text class there is. That is neither the Figma's color nor the theme's black, and it leaves the two lines closer together than the design has them: the contrast ratio between them is 1.61, where black against `gray-700` is 2.19.

An assumption behind this, not verified: that the Figma library's base text color is black. What was seen is that the library's sample text layers for Body/Default and Body/Micro have `color: #000000`, the Micro one labeled `Extras/Black`. If that is the base, then a design's ordinary text is `gray-700` in code by default, and text that a design sets apart as black has no class to carry it.

<details>
<summary> Claude Plan </summary>

1. Add `.text-black { color: $black !important; }` beside `.text-white` in `styles/scss/core/bootstrap-override/utilities/_text.scss`. `$black` is already `var(--pgn-color-black)`:

   https://github.com/openedx/paragon/blob/e7bc5816ab20e41f76d1d02d3588ac72284118dd/styles/scss/core/_variables.scss#L20

2. Document it wherever `text-white` is documented.

What was checked, in an app on Paragon 23.24.0: each of the 108 `.text-*` color classes in the built stylesheets was applied to an element and its computed color read. None is black. The darkest are `text-primary-900` (`rgb(7, 34, 60)`) and `text-primary-800` (`rgb(8, 36, 64)`), both navy, then `text-gray-900` (`rgb(33, 37, 41)`). Headings are black through `--pgn-color-headings-base`, so a heading class is the only existing way to get black text from a class.

Not part of this issue: whether the base text color itself should differ between Figma and the CSS. #4622 is a related case, where the Figma library's text styles and the CSS give different sizes.

</details>
