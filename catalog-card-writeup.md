# A shared `CatalogCard` under `CourseCard` and `PathwayCard`

Written at e739287ac6 (openedx/frontend-app-catalog#176). There is a clean way to share the two cards, and they have already diverged inside this PR. The sketch below is a diff against that head; it is not type-checked or run, and leaves tests untouched.

Not a blocker. The 2026-12-02 review body reads: "I could see making a new `CatalogCard` component that gets used by both `CourseCard` and `PathwayCard`, but that's totally up to you. I'm perfectly happy with having the 2 card components separate for this PR."

## How the two cards relate today

Both render the same Paragon `Card` skeleton: image cap, `CatalogCardBadge`, org above the title, empty section, "Starts: …" footer. Five things differ because a course and a pathway differ: the route, the `data-testid`, the alt text, the badge, and the subtitle.

These differ for no stated reason at e739287ac6:

- **Org line size:** `micro` on `CourseCard` (`src/generic/course-card/index.tsx` line 63), `x-small` on `PathwayCard` (`src/generic/pathway-card/index.tsx` line 70). The `micro` comment (https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4771787229) was a suggestion block on the `CourseCard` line, and 3d3fcd3135 applied it there only.
- **`isClickable`:** `!isLoading` on `CourseCard` (line 44, master's line), `!isLoading && Boolean(pathwayDetailUrl)` on `PathwayCard` (line 50). A course card with no resolved route is still a `div` that presents as clickable, the thing flagged on the pathway card (https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4760674274).
- **Badge while loading:** hidden on `CourseCard` (`!isLoading &&`, line 54), shown whenever there is a label on `PathwayCard` (line 60).
- **`startDate` message:** two messages with identical text under two ids, `generic.course-card.start-date` (on master) and `generic.pathway-card.start-date` (new in this PR).

## The sketch

`src/generic/catalog-card/index.tsx` owns the skeleton. `CourseCard` and `PathwayCard` keep their names, props and exports and become adapters, so the three slots and their contracts are untouched.

```tsx
export interface CatalogCardProps {
  isLoading?: boolean;
  url?: string;
  badge?: ReactNode;
  org?: string;
  title?: string;
  subtitle?: ReactNode;
  imageUrl?: string;
  imageAlt?: string;
  startDate?: string;
  advertisedStart?: string;
  'data-testid'?: string;
}
```

```tsx
// CourseCard's whole render
<CatalogCard
  isLoading={isLoading}
  url={courseAboutUrl}
  badge={(
    <CatalogCardBadge
      className="bg-light-500 text-dark-900"
      label={intl.formatMessage(messages.course)}
    />
  )}
  org={courseOrg}
  title={courseName}
  subtitle={courseNumber}
  imageUrl={courseImageUrl}
  imageAlt={`${courseName} ${courseNumber}`}
  startDate={courseStartDate}
  advertisedStart={courseAdvertisedStart}
  data-testid="course-card"
/>
```

It is six files, +125/-108: `CatalogCard` is 81 lines, `CourseCard` goes from 77 to 46 and `PathwayCard` from 90 to 56. The diff applies cleanly to e739287ac6 (`git apply --check`).

## What it costs

Sharing the skeleton means picking one behaviour for each accidental difference, so the extraction is not behaviour-neutral. The sketch picks:

- **Org line:** `micro` on both, which changes `PathwayCard`.
- **`isClickable`:** needs a URL on both, which changes `CourseCard` when no route resolves.
- **Badge:** hidden while loading on both, which changes `PathwayCard` only if it is given a label while loading.
- **`startDate`:** one message under a new id, `generic.catalog-card.start-date`. This drops `generic.course-card.start-date`, which exists on master; keeping the old id is the alternative.

It leaves `getStartDateDisplay` in `src/generic/course-card/utils.ts`, where `PathwayCard` already imports it from.

Whatever happens with `CatalogCard`, the `micro` / `x-small` split is a concrete miss in this PR as it stands.

## The diff

<details>
<summary>Example diff against e739287ac6 (not type-checked or run, tests untouched)</summary>

```diff
diff --git a/src/generic/catalog-card/index.tsx b/src/generic/catalog-card/index.tsx
new file mode 100644
index 0000000..5fe7151
--- /dev/null
+++ b/src/generic/catalog-card/index.tsx
@@ -0,0 +1,81 @@
+import type { ReactNode } from 'react';
+import { Link } from 'react-router-dom';
+import { useIntl } from '@openedx/frontend-base';
+import { Card, breakpoints, useMediaQuery } from '@openedx/paragon';
+
+import { getStartDateDisplay } from '@src/generic/course-card/utils';
+import { IMAGE_PLACEHOLDER, resolveImageUrl } from '@src/generic/course-image';
+
+import messages from './messages';
+
+export interface CatalogCardProps {
+  isLoading?: boolean;
+  url?: string;
+  badge?: ReactNode;
+  org?: string;
+  title?: string;
+  subtitle?: ReactNode;
+  imageUrl?: string;
+  imageAlt?: string;
+  startDate?: string;
+  advertisedStart?: string;
+  'data-testid'?: string;
+}
+
+export const CatalogCard = ({
+  isLoading,
+  url,
+  badge,
+  org,
+  title,
+  subtitle,
+  imageUrl,
+  imageAlt,
+  startDate,
+  advertisedStart,
+  'data-testid': dataTestId,
+}: CatalogCardProps) => {
+  const intl = useIntl();
+  const isExtraSmall = useMediaQuery({ maxWidth: breakpoints.small.maxWidth });
+
+  const startDateDisplay = (startDate || advertisedStart) ? getStartDateDisplay({
+    start: startDate,
+    advertisedStart,
+  }, intl) : null;
+
+  return (
+    <Card
+      as={url ? Link : 'div'}
+      to={url}
+      // TODO: Temporary use of `d-flex` to fix alignment. Remove once the related Paragon issue
+      // (https://github.com/openedx/paragon/issues/3792) is resolved.
+      className={`d-flex ${isExtraSmall ? 'w-100' : ''}`}
+      isClickable={!isLoading && Boolean(url)}
+      isLoading={isLoading}
+      data-testid={dataTestId}
+    >
+      <Card.ImageCap
+        src={resolveImageUrl(imageUrl)}
+        fallbackSrc={IMAGE_PLACEHOLDER}
+        srcAlt={imageAlt}
+        skeletonDuringImageLoad
+      />
+      {!isLoading && badge}
+      <Card.Header
+        title={(
+          <>
+            <div className="micro font-weight-normal text-gray-700">{org}</div>
+            {title}
+          </>
+        )}
+        subtitle={subtitle}
+        size="sm"
+      />
+      <Card.Section />
+      <Card.Footer textElement={startDateDisplay && intl.formatMessage(messages.startDate, {
+        startDate: startDateDisplay,
+      })}
+      />
+    </Card>
+  );
+};
diff --git a/src/generic/catalog-card/messages.ts b/src/generic/catalog-card/messages.ts
new file mode 100644
index 0000000..a631c19
--- /dev/null
+++ b/src/generic/catalog-card/messages.ts
@@ -0,0 +1,11 @@
+import { defineMessages } from '@openedx/frontend-base';
+
+const messages = defineMessages({
+  startDate: {
+    id: 'generic.catalog-card.start-date',
+    defaultMessage: 'Starts: {startDate}',
+    description: 'Start date.',
+  },
+});
+
+export default messages;
diff --git a/src/generic/course-card/index.tsx b/src/generic/course-card/index.tsx
index 11b8f82..a0ca5ea 100644
--- a/src/generic/course-card/index.tsx
+++ b/src/generic/course-card/index.tsx
@@ -1,15 +1,10 @@
-import { Link } from 'react-router-dom';
-import {
-  Card, useMediaQuery, breakpoints,
-} from '@openedx/paragon';
 import { resolveRouteByRole, useIntl } from '@openedx/frontend-base';
 
 import { courseAboutRole } from '@src/constants';
+import { CatalogCard } from '@src/generic/catalog-card';
 
-import { IMAGE_PLACEHOLDER, resolveImageUrl } from '../course-image';
 import type { CourseCardProps } from './types';
 import messages from './messages';
-import { getStartDateDisplay } from './utils';
 import CatalogCardBadge from '../catalog-card-badge';
 
 export const CourseCard = ({
@@ -23,55 +18,29 @@ export const CourseCard = ({
   courseAdvertisedStart,
 }: CourseCardProps) => {
   const intl = useIntl();
-  const isExtraSmall = useMediaQuery({ maxWidth: breakpoints.small.maxWidth });
-
-  const startDateDisplay = (courseStartDate || courseAdvertisedStart) ? getStartDateDisplay({
-    start: courseStartDate,
-    advertisedStart: courseAdvertisedStart,
-  }, intl) : null;
 
   const courseAboutUrl = courseId
     ? resolveRouteByRole(courseAboutRole, { courseId })?.url
     : undefined;
 
   return (
-    <Card
-      as={courseAboutUrl ? Link : 'div'}
-      to={courseAboutUrl}
-      // TODO: Temporary use of `d-flex` to fix alignment. Remove once the related Paragon issue
-      // (https://github.com/openedx/paragon/issues/3792) is resolved.
-      className={`d-flex ${isExtraSmall ? 'w-100' : ''}`}
-      isClickable={!isLoading}
+    <CatalogCard
       isLoading={isLoading}
-      data-testid="course-card"
-    >
-      <Card.ImageCap
-        src={resolveImageUrl(courseImageUrl)}
-        fallbackSrc={IMAGE_PLACEHOLDER}
-        srcAlt={`${courseName} ${courseNumber}`}
-        skeletonDuringImageLoad
-      />
-      {!isLoading && (
+      url={courseAboutUrl}
+      badge={(
         <CatalogCardBadge
           className="bg-light-500 text-dark-900"
           label={intl.formatMessage(messages.course)}
         />
       )}
-      <Card.Header
-        title={(
-          <>
-            <div className="micro font-weight-normal text-gray-700">{courseOrg}</div>
-            {courseName}
-          </>
-        )}
-        subtitle={courseNumber}
-        size="sm"
-      />
-      <Card.Section />
-      <Card.Footer textElement={startDateDisplay && intl.formatMessage(messages.startDate, {
-        startDate: startDateDisplay,
-      })}
-      />
-    </Card>
+      org={courseOrg}
+      title={courseName}
+      subtitle={courseNumber}
+      imageUrl={courseImageUrl}
+      imageAlt={`${courseName} ${courseNumber}`}
+      startDate={courseStartDate}
+      advertisedStart={courseAdvertisedStart}
+      data-testid="course-card"
+    />
   );
 };
diff --git a/src/generic/course-card/messages.ts b/src/generic/course-card/messages.ts
index 43e5c6d..81e58fb 100644
--- a/src/generic/course-card/messages.ts
+++ b/src/generic/course-card/messages.ts
@@ -6,11 +6,6 @@ const messages = defineMessages({
     defaultMessage: 'Course',
     description: 'Course badge label.',
   },
-  startDate: {
-    id: 'generic.course-card.start-date',
-    defaultMessage: 'Starts: {startDate}',
-    description: 'Start date.',
-  },
 });
 
 export default messages;
diff --git a/src/generic/pathway-card/index.tsx b/src/generic/pathway-card/index.tsx
index 21c5ec3..7956e0e 100644
--- a/src/generic/pathway-card/index.tsx
+++ b/src/generic/pathway-card/index.tsx
@@ -1,16 +1,12 @@
-import { Link } from 'react-router-dom';
-import { FormattedMessage, resolveRouteByRole, useIntl } from '@openedx/frontend-base';
-import {
-  Card, Icon, Stack, breakpoints, useMediaQuery,
-} from '@openedx/paragon';
+import { FormattedMessage, resolveRouteByRole } from '@openedx/frontend-base';
+import { Icon, Stack } from '@openedx/paragon';
 import { FormatListBulleted } from '@openedx/paragon/icons';
 
 import { pathwayDetailRole } from '@src/constants';
+import { CatalogCard } from '@src/generic/catalog-card';
 
-import { IMAGE_PLACEHOLDER, resolveImageUrl } from '../course-image';
 import messages from './messages';
 import type { PathwayCardProps } from './types';
-import { getStartDateDisplay } from '../course-card/utils';
 import CatalogCardBadge from '../catalog-card-badge';
 
 export const PathwayCard = ({
@@ -26,65 +22,35 @@ export const PathwayCard = ({
   categoryBackgroundColor,
   categoryTextColor,
 }: PathwayCardProps) => {
-  const intl = useIntl();
-  const isExtraSmall = useMediaQuery({ maxWidth: breakpoints.small.maxWidth });
-  const startDateDisplay = (startDate || advertisedStart)
-    ? getStartDateDisplay({
-        start: startDate,
-        advertisedStart,
-      }, intl)
-    : null;
-
   const pathwayDetailUrl = pathwayId
     ? resolveRouteByRole(pathwayDetailRole, { pathwayId })?.url
     : undefined;
   const categoryBadgeLabel = (categoryLabel || '').trim();
 
   return (
-    <Card
-      as={pathwayDetailUrl ? Link : 'div'}
-      to={pathwayDetailUrl}
-      // TODO: Temporary use of `d-flex` to fix alignment. Remove once the related Paragon issue
-      // (https://github.com/openedx/paragon/issues/3792) is resolved.
-      className={`d-flex ${isExtraSmall ? 'w-100' : ''}`}
-      isClickable={!isLoading && Boolean(pathwayDetailUrl)}
+    <CatalogCard
       isLoading={isLoading}
-      data-testid="pathway-card"
-    >
-      <Card.ImageCap
-        src={resolveImageUrl(imageUrl)}
-        fallbackSrc={IMAGE_PLACEHOLDER}
-        srcAlt={name}
-        skeletonDuringImageLoad
-      />
-      {categoryBadgeLabel && (
+      url={pathwayDetailUrl}
+      badge={categoryBadgeLabel && (
         <CatalogCardBadge
           label={categoryBadgeLabel}
           backgroundColor={categoryBackgroundColor}
           textColor={categoryTextColor}
         />
       )}
-      <Card.Header
-        title={(
-          <>
-            <div className="x-small font-weight-normal text-gray-700">{org}</div>
-            {name}
-          </>
-        )}
-        subtitle={itemCount !== undefined && (
-          <Stack gap={1} direction="horizontal">
-            <Icon size="sm" src={FormatListBulleted} />
-            <FormattedMessage {...messages.courseCount} values={{ count: itemCount }} />
-          </Stack>
-        )}
-        size="sm"
-      />
-      <Card.Section />
-      <Card.Footer
-        textElement={startDateDisplay && intl.formatMessage(messages.startDate, {
-          startDate: startDateDisplay,
-        })}
-      />
-    </Card>
+      org={org}
+      title={name}
+      subtitle={itemCount !== undefined && (
+        <Stack gap={1} direction="horizontal">
+          <Icon size="sm" src={FormatListBulleted} />
+          <FormattedMessage {...messages.courseCount} values={{ count: itemCount }} />
+        </Stack>
+      )}
+      imageUrl={imageUrl}
+      imageAlt={name}
+      startDate={startDate}
+      advertisedStart={advertisedStart}
+      data-testid="pathway-card"
+    />
   );
 };
diff --git a/src/generic/pathway-card/messages.ts b/src/generic/pathway-card/messages.ts
index 81df884..8a3dbbc 100644
--- a/src/generic/pathway-card/messages.ts
+++ b/src/generic/pathway-card/messages.ts
@@ -6,11 +6,6 @@ const messages = defineMessages({
     defaultMessage: '{count, plural, one {# Course} other {# Courses}}',
     description: 'Number of courses in a pathway.',
   },
-  startDate: {
-    id: 'generic.pathway-card.start-date',
-    defaultMessage: 'Starts: {startDate}',
-    description: 'Start date.',
-  },
 });
 
 export default messages;
```

</details>
