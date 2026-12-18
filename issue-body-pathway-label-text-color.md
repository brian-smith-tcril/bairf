> [!NOTE]
> This issue was written by Claude (Claude Code) and reviewed before posting.

**Goal:** decide what the pathways strip on a course card does when a pathway category's text color is not readable on the strip.

**Why:** each pathway label in the strip is drawn in its category's text color, without the background color that color is paired with:

https://github.com/openedx/frontend-app-learner-dashboard/blob/f2ce0f7923dec7b8f26ff6beb7f1fff2ad8960d5/src/containers/CourseCard/components/CourseCardPathways/index.tsx#L14-L18

The two colors are a pair. `CategoryBadge` is where they are used together:

https://github.com/openedx/frontend-app-learner-dashboard/blob/f2ce0f7923dec7b8f26ff6beb7f1fff2ad8960d5/src/components/CategoryBadge.tsx#L15-L19

In the strip, the text color lands on the strip's own background, `bg-dark-100` (`#F2F3F3` in Paragon's light theme), and on `bg-white` for a label that overflows into the "+N" popup:

https://github.com/openedx/frontend-app-learner-dashboard/blob/f2ce0f7923dec7b8f26ff6beb7f1fff2ad8960d5/src/components/InfoStrip/InfoStrip.tsx#L33

https://github.com/openedx/frontend-app-learner-dashboard/blob/f2ce0f7923dec7b8f26ff6beb7f1fff2ad8960d5/src/components/InfoStrip/MoreItemsPopover.tsx#L45-L50

A dark text color is readable there. A light one is not:

| Category text color | Where the pair is from | On the strip (`#F2F3F3`) | In the popup (`#FFFFFF`) |
|---|---|---|---|
| `#9B1766` | [this repo's mock data](https://github.com/openedx/frontend-app-learner-dashboard/blob/f2ce0f7923dec7b8f26ff6beb7f1fff2ad8960d5/src/data/services/lms/__mocks__/pathways.ts#L41-L42) | 6.98:1 | 7.75:1 |
| `#00486F` | [this repo's mock data](https://github.com/openedx/frontend-app-learner-dashboard/blob/f2ce0f7923dec7b8f26ff6beb7f1fff2ad8960d5/src/data/services/lms/__mocks__/pathways.ts#L11-L12) | 8.76:1 | 9.74:1 |
| `#4A00B8` | [this repo's mock data](https://github.com/openedx/frontend-app-learner-dashboard/blob/f2ce0f7923dec7b8f26ff6beb7f1fff2ad8960d5/src/data/services/lms/__mocks__/pathways.ts#L101-L102) | 9.52:1 | 10.59:1 |
| `#ffffff` | [frontend-app-catalog's mock data](https://github.com/openedx/frontend-app-catalog/blob/cf1158c17f6a8636450b58b95c0a42e309950785/src/__mocks__/catalogSearch.ts#L95-L96), paired with `#000cb0` | 1.11:1 | 1:1 |

The ratios are computed from the hex values, not measured on a page. For reference, [WCAG 2.1, 1.4.3 Contrast (Minimum)](https://www.w3.org/TR/WCAG21/#contrast-minimum): "The visual presentation of text and images of text has a contrast ratio of at least 4.5:1".

The question, which is a product and design one: is a category's text color expected to always be dark enough for the strip, or does the strip need to handle a light one?

How it came up: a [review thread on #880](https://github.com/openedx/frontend-app-learner-dashboard/pull/880#discussion_r4950650459), left for a follow-up issue so that the PR could land. #880 is part of #866. An [earlier thread on #879](https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4432047461) asked whether an admin could configure a badge whose text is unreadable, and the answer there was that it "should be handled in the backend or within the admin panel in some way". A check there of a category's text color against its own background color would not cover the same text on the strip.

This is the dashboard's strip only. The pathways strip on the course pages in frontend-app-learning does not color its labels by category:

https://github.com/openedx/frontend-app-learning/blob/9d08ebf57116c6f6fb0fb2ce9db1f561e2a5b88b/src/pathways/pathways-strip/CoursePathwaysStrip.tsx#L18-L25

<details>
<summary> Claude Plan </summary>

Nothing to build until the question is answered. What each answer touches:

1. A category's text color is always dark enough for the strip. Nothing changes in this repo. The constraint belongs where the colors are set; openedx/openedx-platform#39203 is the open issue for the pathways API.
2. The strip handles any text color. The change is the `label` built in `CourseCardPathways/index.tsx` line 17. `InfoStrip` renders that same node in the strip and in the popup, so one change covers both. What the label becomes is a design decision.

What was checked: the four files linked above at f2ce0f7923, and the three color pairs in `src/data/services/lms/__mocks__/pathways.ts`. There is no backend for the pathways yet, so the colors a real site sends are not known. Nothing was looked at in a browser for this issue.

</details>
