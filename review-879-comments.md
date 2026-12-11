# Draft review comments for openedx/frontend-app-learner-dashboard#879

Drafted 2026-10-31 against head `f4852b343a`. Each comment is posted as an inline review comment on the PR, on the `RIGHT` side at the line given; the body under each heading is the text to post, verbatim. The ledger entry each one rests on is named so the record stays in `review-879.md`. Status per comment: `draft`, `posted <thread url>`.

The review summary carries the disclosure; the inline comments do not repeat it. Under each comment, "Diff context" shows the hunk the way the review will, with the anchor lines marked, so the draft reads as the review will.

## Review summary

Status: posted in review https://github.com/openedx/frontend-app-learner-dashboard/pull/879#pullrequestreview-5723298330 (2026-10-31)

> I tested this out locally and it looks great! When looking through the code I noticed a few things I had questions about and left a couple comments.
> 
> The inline comments were drafted with Claude Code and reviewed before posting.

## 1. Icon

File: `src/utils/icons/CardsStackIcon.tsx`
Line: 3 (`export const CardsStackIcon`), side RIGHT
Ledger: entry 5
Status: posted as https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4432047456 (2026-10-31)

Diff context (new file, every line is `+`; `>` marks the anchor):

```
   1 | +import React from 'react';
   2 | +
>  3 | +export const CardsStackIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
   4 | +  <svg
   5 | +    xmlns="http://www.w3.org/2000/svg"
   6 | +    width={24}
```

> Is there a specific reason for using an inline SVG here? From the conversation in Figma I can see that it's [from Material Symbols](https://fonts.google.com/icons?selected=Material+Symbols+Outlined:cards_stack:FILL@0;wght@400;GRAD@0;opsz@24&icon.query=card&icon.size=24&icon.color=%23e3e3e3&icon.set=Material+Symbols). I'd much prefer to use an [existing Paragon icon](https://paragon-openedx.netlify.app/foundations/icons/) here instead. The ones that seem the most visually similar to me are:
>
> - [`LibraryBooks`](https://github.com/openedx/paragon/blob/release-23.x/icons/svg/library_books.svg) <img src="https://github.com/user-attachments/assets/c6b96d65-c5aa-4454-a041-aa5749f140ff" width="64" alt="LibraryBooks">
> - [`DynamicFeed`](https://github.com/openedx/paragon/blob/release-23.x/icons/svg/dynamic_feed.svg) <img src="https://github.com/user-attachments/assets/975cef85-d8af-4290-9ad4-e617279c0982" width="64" alt="DynamicFeed">
> - [`AutoAwesomeMotion`](https://github.com/openedx/paragon/blob/release-23.x/icons/svg/auto_awesome_motion.svg) <img src="https://github.com/user-attachments/assets/9fae5821-7c50-48dc-ae87-98de42bbbc19" width="64" alt="AutoAwesomeMotion">
> - [`Collections`](https://github.com/openedx/paragon/blob/release-23.x/icons/svg/collections.svg) <img src="https://github.com/user-attachments/assets/0db8fef9-8b41-40a4-99f9-6a7b139191ef" width="64" alt="Collections">
> - [`FilterNone`](https://github.com/openedx/paragon/blob/release-23.x/icons/svg/filter_none.svg) <img src="https://github.com/user-attachments/assets/7d5bb0aa-c5cb-4abd-8527-09d2174a66dc" width="64" alt="FilterNone">
>
> If none of those are acceptable from a design perspective I can look into adding the specific material symbol icon for this to Paragon as we've done with some other SVGs in the past.

## 2. Category colors

File: `src/components/CategoryBadge.tsx`
Lines: 20 to 23 (`const hasCustomColors = ...` through `isValidCssColor(categoryTextColor)`), side RIGHT
Ledger: entry 4
Status: posted as https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4432047461 (2026-10-31)

Diff context (new file, every line is `+`; `>` marks the anchor):

```
  17 | +  categoryTextColor,
  18 | +  className,
  19 | +}: CategoryBadgeProps) => {
> 20 | +  const hasCustomColors = !!categoryBackgroundColor
> 21 | +    && !!categoryTextColor
> 22 | +    && isValidCssColor(categoryBackgroundColor)
> 23 | +    && isValidCssColor(categoryTextColor);
  24 | +
  25 | +  return (
  26 | +    <Badge
```

> I can see `categoryBackgroundColor` and `categoryTextColor` are expected to come from the backend, and I'm assuming the plan is for them to be configurable per category by an admin. This means (unless there's a11y validation in a configuration UI) admins would be able to configure the badge colors in a way that makes the text unreadable. Is that something we're ok with?

## 3. Course badge

File: `src/containers/CourseCard/components/CourseHeaderActions.tsx`
Lines: 10 to 13 (the `<CategoryBadge ... />` for the Course label), side RIGHT
Ledger: entry 6, finding A
Status: posted as https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4432047465 (2026-10-31)

Diff context (new file, every line is `+`; `>` marks the anchor):

```
   7 | +
   8 | +export const CourseHeaderActions = ({ cardId }: { cardId: string }) => (
   9 | +  <Stack direction="horizontal" gap={1}>
> 10 | +    <CategoryBadge
> 11 | +      categoryLabel={<FormattedMessage {...messages.courseBadge} />}
> 12 | +      className="text-dark-900 bg-light-500"
> 13 | +    />
  14 | +    <CourseCardMenu cardId={cardId} />
  15 | +  </Stack>
  16 | +);
```

> This will show the "Course" badge on every course card for every learner, whether or not the site has any pathways. Is that intentional?

# Code-quality pass

Drafted 2026-12-11 against head `f9605debd3` (merge base `73ed8b0f75`). Five inline comments were drafted, numbered on from the three above, all small and none blocking; comment 4 is dropped, which leaves 5 to 8. Each opens with the "Comment generated by Claude" note block and has no first person below it; anything in Brian's voice goes above the block, in his words. They go up as one pending review on Brian's word, one call per comment. Status per comment: `draft`, then `pending <thread url>` while the review is unsubmitted, then `posted <thread url>`.

## Review summary

Status: Brian's to write, in his own words (2026-12-11: "i'll go ahead and post a 'i had claude review this and post findings inline' review"). Nothing drafted here. The pending review, https://github.com/openedx/frontend-app-learner-dashboard/pull/879#pullrequestreview-6293353861 (`node_id` `PRR_kwDOHcaPgc8AAAABdxz1hQ`, at f9605debd3), was created with no body. Brian submitted it on 2026-12-11 at 05:19 UTC as a comment review, with his own body:

> Overall I'm super happy with the shape of this one now!
>
> I had Claude do a pass and leave some inline comments/suggestions.

## 4. The category `div`'s key

File: `src/containers/PathwaysPanel/index.tsx`
Lines: 16 to 18 (the `categoryLabelPlural` destructuring through the `div` with the `key`), side RIGHT
Ledger: entry 16, finding 1
Status: dropped, not posted (Brian, 2026-12-11; the "Decided" line in entry 16). Kept below as drafted

Diff context (new file, every line is `+`; `>` marks the anchor lines):

```
  13 | +      if (!pathways.length) {
  14 | +        return null;
  15 | +      }
> 16 | +      const { categoryLabelPlural } = pathways[0].pathway;
> 17 | +      return (
> 18 | +        <div className="mb-5" key={categoryLabelPlural}>
  19 | +          <PathwaysList categoryLabelPlural={categoryLabelPlural} pathways={pathways} />
  20 | +        </div>
  21 | +      );
```

> > [!NOTE]
> > Comment generated by Claude
>
> The `key` here is the plural label, which is display text: two categories with the same plural label would get the same key. `category`, the identifier the pathways are grouped by, is on the same object and would be safer to key on:
>
> ```suggestion
>       const { category, categoryLabelPlural } = pathways[0].pathway;
>       return (
>         <div className="mb-5" key={category}>
> ```

## 5. The slot's import path

File: `src/slots/PathwaysPanelSlot/index.tsx`
Line: 3 (the `PathwaysPanel` import), side RIGHT
Ledger: entry 16, finding 2
Status: posted https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4883453841 (2026-12-11, in review 6293353861, submitted 05:19 UTC; comment `node_id` `PRRC_kwDOHcaPgc8AAAABIxOXkQ`)

Diff context (new file, every line is `+`; `>` marks the anchor line):

```
   1 | +import { Slot } from '@openedx/frontend-base';
   2 | +
>  3 | +import { PathwaysPanel, PathwaysPanelProps } from '../../containers/PathwaysPanel';
   4 | +
   5 | +export const PathwaysPanelSlot = ({ pathwaysByCategory }: PathwaysPanelProps) => (
   6 | +  <Slot
```

> > [!NOTE]
> > Comment generated by Claude
>
> ```suggestion
> import { PathwaysPanel, PathwaysPanelProps } from '@src/containers/PathwaysPanel';
> ```

Brian, 2026-12-11: "just an inline suggestion with the disclaimer (no prose)". The draft's prose is gone; the other added imports that climb with `../` have their own suggestion-only comments, 9 to 11.

## 6. The README example and an empty category

File: `src/slots/PathwaysPanelSlot/README.md`
Line: 30 (the `pathwaysByCategory.map(` line of the example), side RIGHT
Ledger: entry 16, finding 3
Status: posted https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4883454390 (2026-12-11, in review 6293353861, submitted 05:19 UTC; comment `node_id` `PRRC_kwDOHcaPgc8AAAABIxOZtg`)

Diff context (new file, every line is `+`; `>` marks the anchor line):

```
  27 | +  <div className="border border-primary rounded bg-light-200 p-4 mb-4">
  28 | +    <h3 className="h4 text-primary">My custom pathways panel</h3>
  29 | +    <ul className="list-unstyled mb-0">
> 30 | +      {pathwaysByCategory.map(({ pathways }) => (
  31 | +        <li key={pathways[0].pathway.id} className="d-flex align-items-center py-1">
  32 | +          <span className="badge badge-pill badge-primary mr-2">{pathways.length}</span>
  33 | +          {pathways[0].pathway.categoryLabelPlural}
```

> > [!NOTE]
> > Comment generated by Claude
>
> `PathwaysPanel` skips a category that has no pathways (`if (!pathways.length) { return null; }`, with a test for it), so the slot's `pathwaysByCategory` prop can carry one. This example reads `pathways[0]` for every category and would throw on an empty one. Filtering first keeps the example safe to copy:
>
> ```suggestion
>       {pathwaysByCategory.filter(({ pathways }) => pathways.length > 0).map(({ pathways }) => (
> ```

## 7. Two declarations in `.dashboard-section-heading` that are already set

File: `src/containers/Dashboard/index.scss`
Lines: 38 to 40 (the three declarations of `.dashboard-section-heading`), side RIGHT
Ledger: entry 16, finding 4
Status: posted https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4883455061 (2026-12-11, in review 6293353861, submitted 05:19 UTC; comment `node_id` `PRRC_kwDOHcaPgc8AAAABIxOcVQ`)

Diff context (`>` marks the anchor lines):

```
  35 |  }
  36 |  
  37 | +.dashboard-section-heading {
> 38 | +  display: flex;
> 39 | +  align-items: center;
> 40 | +  min-height: var(--dashboard-section-heading-height);
  41 | +}
  42 | +
  43 |  .dashboard-title {
```

> > [!NOTE]
> > Comment generated by Claude
>
> Both elements that carry this class are already flex containers with centred items: the courses heading through `.pgn__sticky` (`display: flex`) and `.course-list-heading-container` (`align-items: center`), and the pathway category heading through the horizontal `Stack`'s `.pgn__hstack` (`display: flex` and `align-items: center`). That leaves `min-height` as the only declaration here that changes anything, so the rule could be just that:
>
> ```suggestion
>   min-height: var(--dashboard-section-heading-height);
> ```

## 8. Where the pathway types live

File: `src/data/services/lms/api.ts`
Line: 6 (the `import type { PathwaysInCategoryData }` line), side RIGHT
Ledger: entry 16, finding 5
Status: posted https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4883455663 (2026-12-11, in review 6293353861, submitted 05:19 UTC; comment `node_id` `PRRC_kwDOHcaPgc8AAAABIxOerw`)

Diff context (`>` marks the anchor line):

```
   3 |  import urls from '@src/data/services/lms/urls';
   4 |  import { stringifyUrl } from '@src/data/services/lms/utils';
   5 |  import eventNames from '@src/tracking/constants';
>  6 | +import type { PathwaysInCategoryData } from '@src/hooks/usePathwayData';
   7 |  
   8 |  const initializeList = async (user) => {
   9 |    const { data } = await getAuthenticatedHttpClient().get(
```

> > [!NOTE]
> > Comment generated by Claude
>
> `PathwaysInCategoryData` is what this module's `getPathwaysByCategory` returns, but it is declared in `src/hooks/usePathwayData.ts`, which imports `@src/data/hooks`, which imports this file. So the data layer takes its return type from a hook that is built on top of it (the import is type-only, so nothing is circular at runtime). Is there a specific reason for `PathwayData` and `PathwaysInCategoryData` to live in the hook's file rather than beside the API function? openedx/frontend-app-learning#2159 keeps the same shape in [`src/pathways/data/types.ts`](https://github.com/openedx/frontend-app-learning/blob/5f50fcf6ec597b1b3c8db85d148276ee80538bc8/src/pathways/data/types.ts), next to its `api.ts`.

## 9. `PathwaysList.tsx`'s import path

File: `src/containers/PathwaysPanel/PathwaysList.tsx`
Line: 3 (the `PathwayCard` import), side RIGHT
Ledger: entry 16, finding 2
Status: posted https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4883456300 (2026-12-11, in review 6293353861, submitted 05:19 UTC; comment `node_id` `PRRC_kwDOHcaPgc8AAAABIxOhLA`)

Diff context (new file, every line is `+`; `>` marks the anchor line):

```
   1 | +import { Icon, Stack } from '@openedx/paragon';
   2 | +import { PathwayData } from '@src/hooks/usePathwayData';
>  3 | +import { PathwayCard } from '../PathwayCard';
   4 | +import { FilterNone } from '@openedx/paragon/icons';
   5 | +
   6 | +export interface PathwaysListProps {
```

> > [!NOTE]
> > Comment generated by Claude
>
> ```suggestion
> import { PathwayCard } from '@src/containers/PathwayCard';
> ```

## 10. `CourseHeaderActions.tsx`'s import path

File: `src/containers/CourseCard/components/CourseHeaderActions.tsx`
Line: 7 (the `messages` import), side RIGHT
Ledger: entry 16, finding 2
Status: posted https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4883457078 (2026-12-11, in review 6293353861, submitted 05:19 UTC; comment `node_id` `PRRC_kwDOHcaPgc8AAAABIxOkNg`)

Diff context (new file, every line is `+`; `>` marks the anchor line):

```
   4 | +import { CategoryBadge } from '@src/components/CategoryBadge';
   5 | +import { useCourseData } from '@src/hooks';
   6 | +import CourseCardMenu from './CourseCardMenu';
>  7 | +import messages from '../messages';
   8 | +
   9 | +export const CourseHeaderActions = ({ cardId }: { cardId: string }) => {
  10 | +  const course = useCourseData(cardId)?.course;
```

> > [!NOTE]
> > Comment generated by Claude
>
> ```suggestion
> import messages from '@src/containers/CourseCard/messages';
> ```

## 11. `CourseHeaderActions.test.tsx`'s import path

File: `src/containers/CourseCard/components/CourseHeaderActions.test.tsx`
Line: 5 (the `messages` import), side RIGHT
Ledger: entry 16, finding 2
Status: posted https://github.com/openedx/frontend-app-learner-dashboard/pull/879#discussion_r4883457941 (2026-12-11, in review 6293353861, submitted 05:19 UTC; comment `node_id` `PRRC_kwDOHcaPgc8AAAABIxOnlQ`)

Diff context (new file, every line is `+`; `>` marks the anchor line):

```
   2 | +import { IntlProvider } from '@openedx/frontend-base';
   3 | +
   4 | +import { useCourseData } from '@src/hooks';
>  5 | +import messages from '../messages';
   6 | +import { CourseHeaderActions } from './CourseHeaderActions';
   7 | +
   8 | +jest.mock('./CourseCardMenu', () => jest.fn(() => <div>CourseCardMenu</div>));
```

> > [!NOTE]
> > Comment generated by Claude
>
> ```suggestion
> import messages from '@src/containers/CourseCard/messages';
> ```

