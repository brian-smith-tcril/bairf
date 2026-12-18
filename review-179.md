# Review: openedx/frontend-app-catalog#179 — refactor(sharing): centralize social link generation

https://github.com/openedx/frontend-app-catalog/pull/179

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

First of a four-PR stack by navinkarkera (open-craft fork), all against `master`: #179 (this, the sharing refactor) → #180 `refactor(course-about): extract embeddable course content` → #181 `feat(pathways): add pathway detail page` → #182 `feat(pathways): open course details in a modal`. Neither the title nor the body has "FC-0137"; the stack's branches are `navin/fal-4380/...`. What the body says it does: share generation and rendering move into one reusable module, "used by Course About and ready for other pages"; a share target can be the current page, an explicit URL, or hidden; the old `SocialLink` and `SocialLinks` are replaced by shared `ShareLink` and `ShareLinks` and "The old names are removed". Testing instructions are four bullets on a Course About page (icon order, tooltip, the tweet, Facebook and email contents, a narrow viewport); no patch, no screenshots. The body discloses "Co-authored by GPT 6.1 Sol". It says "Base: upstream `master` (includes #178)" and to use the Files changed tab.

2026-12-18, effort opened on Brian's word ("let's open a review effort for catalog 179, there's a comment on there saying it's ready for me"). Head a7459724d7, merge base with `master` cf1158c17f, which is `master`'s tip (the squash of #178, landed 2026-12-15 at 19:53 UTC), so the PR's diff against `master` is its own change: 19 files, +796/-511, ten commits. Oldest first: 427c76a `refactor(sharing): centralize social link generation` (authored 2026-10-30), 3645b18 `test(sharing): cover compatibility wrapper and invalid base URLs`, cbd25aa `refactor(sharing): remove unused compatibility aliases`, ca86b6b `refactor(sharing): drop unused target from getShareLinks result`, 3302038 `fix(sharing): reject relative share targets that leave the site`, cc664aa `refactor(sharing): share one current-page target default`, 9a114bf `docs(sharing): expose ShareLink and point imports at the package`, abcf172 `fix(sharing): drop tab stripping before absolute URL detection` (these eight authored by 2026-11-05), then b847fc1 `docs(sharing): trim redundant sidebar share comment` and a745972 `refactor(sharing): return share links directly`, both of 2026-12-16. The branch was force-pushed on 2026-12-16 at 10:52 UTC (the rebase onto `master` after #178) and the last two commits pushed after it.

The 19 files: new under `src/generic/share-links/` (`utils.ts` +118, `types.ts` +34, `index.ts` +3, `__tests__/shareLinks.test.tsx` +266, and `ShareLinks.tsx`, a rename with 9 lines changed); removed from `src/course-about/course-sidebar/sidebar-social/`: `utils.ts` -82, `types.ts` -8, `__tests__/utils.test.ts` -258; changed there: `SidebarSocial.tsx` (45 lines), `__tests__/SidebarSocial.test.tsx` (142), `../CourseSidebar.tsx` (11); `src/course-about/CourseAboutPage.test.tsx` (78); `src/index.ts` +1; and the two slots: `src/slots/CourseAboutSidebarSlot/` (`index.tsx` 11 lines, `README.md` +1, a new `index.test.tsx` +121) and `src/slots/CourseAboutSidebarSocialSlot/` (`index.tsx` 17 lines, `README.md` 15, a new `index.test.tsx` +87). So it touches the public surface: an export added to `src/index.ts` and the props or docs of two slots.

On the PR, read whole: the body, the conversation, the reviews and the threads. ChrisChV (open-craft, the internal review) requested changes on 2026-11-04 at a3ec39c051 with five inline comments, and approved on 2026-11-05 at 28154eee82 after navinkarkera's fixes; that approval predates the rebase and the two commits of 2026-12-16. The five threads, each answered "Fixed" or the like by navinkarkera on 2026-11-05, all unresolved and outdated, none Brian's: the relative-target check in `utils.ts` could be bypassed (`new URL('/\\evil.com/x', base)`, a tab before the slashes; "Low impact since it's only a share link"); `@src/...` imports in the social slot's README, twice ("plugin authors can't import from it"), now `@openedx/frontend-app-catalog`; `ShareLink` not exported from `src/index.ts`, now added; a default repeated in `CourseAboutSidebarSlot/index.tsx`, now shared. The conversation: 2026-12-15, rpenido: "#178 was just merged. Can you rebase this and ping Brian when it is ready for upstream review?"; 2026-12-16 at 17:32 UTC, navinkarkera: "@brian-smith-tcril This is ready for your review." Nothing on the PR from Brian. His review is not requested through GitHub; nobody's is.

GitHub at opening: mergeable, merge state clean, review decision empty, no reviews requested, labels "open-source-contribution" and "core contributor", all six checks pass on a7459724d7 (`test`, `commitlint / commitlint`, `version-check / version-check`, `codecov/patch`, `codecov/project`, `openedx/cla`). #180 above it is at f385673dc1 (whether it holds a7459724d7 is not checked).

Not read: the diff, any file of it. Nothing run; `npm ci` has not been run in the code worktree yet. Nothing rendered. Not started: any pass.

2026-12-18, later: a baseline pass on Brian's word, with three questions: does it break existing plugins, why is it happening, is it scary ("i'm not looking to post an actual review yet, just want to get that baseline"). No sync (head unchanged, a7459724d7); the heads of #180 (f385673dc1), #181 (110a118e25) and #182 (3a5312f395) fetched from the fork to read how they use this module; each holds a7459724d7. Read from the diff, nothing run: no existing plugin contract is removed or reshaped (entry 2); the reason for the PR is in the three PRs above it and not in its body (entry 1). What stands out, all Brian's to weigh and none drafted: `shareTarget` is a new prop on two public slots with no caller in this PR (entry 3); a `hidden` target unmounts the social slot (entry 4); `resolveShareTarget` has no caller in this PR and guards more than its one later caller passes (entry 5). Tests read against the ones removed (entry 6); small things parked (entry 7). Not done: `npm ci`, the suite, types, lint, any render (CI's `test` passes on a7459724d7); #180 to #182 are read only where they touch this module.

2026-12-18, later: Brian on the title: `refactor` is not raised (entry 7). Then, on reading the PR: "my big issue with this PR is i just don't know what to look at (or what i'm looking at)". A reading order was given in chat (the three types, `getShareLinks`, `SidebarSocial.tsx`, then `shareTarget` down the four components, then `src/index.ts` and the READMEs; renames, deletions and tests last), and on his word the diff viewer of the learning frontend-base port is copied into this effort, `diff-viewer/`, to be tailored here ("just copy it into this review effort so we can tailor it for this PR"); moving it to bairf `main` is a later sidequest, with what the port and this review each needed as its input (`diff-viewer/README.md`, last section). `diff-viewer/make-patch` writes the PR's diff as whole files in that reading order, with `sidebar-social/types.ts`, `utils.ts` and `SocialLinks.tsx` each paired with the `share-links/` file that replaced it; `diff-viewer/179-a745972.patch` is that patch at a7459724d7: 17 entries for the 19 files (the two old files that are only a pair's base are not listed again), +767/-482 where git counts +796/-511, the difference being the lines a pair matches. Scripted check, nobody looked at the page: a headless Chrome loaded `http://127.0.0.1:8765/`; the page reported "17 files, +767 −482, whole files", the three pairs as `rename-changed` with both names, the file list in the script's order with a "Tests" heading before the six test files, and no error or exception. Running from this session: `python3 diff-viewer/serve.py diff-viewer/179-a745972.patch` on port 8765. The headless Chrome (port 9223) is stopped. Now Brian's: looking at it in his own browser.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-18 | cf1158c17f | a7459724d7 | effort opened: the PR body, the conversation, the three reviews and the five threads, the own commit list and the file stat against `master`, checks and merge state from GitHub. The diff not read, not run, suite not run | none |
| 2026-12-18 | cf1158c17f | a7459724d7 | no sync (row added by hand; head unchanged). Baseline on Brian's word. The whole diff against `master`, 19 files, read: the eleven source and README files line by line at the head and as a diff, the removed `sidebar-social/utils.ts`, `types.ts` and `__tests__/utils.test.ts` at `master`, the five test files at the head; `src/index.ts` and `package.json` `exports` at both ends; the social slot's README at `master`; `.releaserc`; npm's version list for the package. From the fork, at #180 f385673dc1, #181 110a118e25 and #182 3a5312f395: `git grep` for the module's names, `CourseAboutBody.tsx`, `PathwaySidebar.tsx`, `PathwayCourseModal.tsx` (the lines that build the share target), and the stack's diff to the module above this PR. #173's body and closing comment. Not run, suite not run, nothing rendered | none: entries 1 to 7, nothing drafted, nothing on GitHub |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Why is this PR happening?

Status: open: Brian's (the answer is found; whether the body should say it is his). Nothing drafted
Rests on: #173's body and its closing comment of 2026-11-02; `src/course-about/CourseAboutBody.tsx` at f385673dc1 (#180); `src/pathway-detail/PathwaySidebar.tsx` at 110a118e25 (#181); `src/pathway-detail/PathwayCourseModal.tsx` at 3a5312f395 (#182)

- The stack is #173 `feat(pathways): add pathway detail page` (closed 2026-11-02) split in four. #173's test steps name the two needs: "page sharing" on the pathway page, and "verify modal sharing targets the course URL, not the pathway URL".
- On `master` the share links can only be built for a course and only for `window.location.href`: `getSocialLinks(intl)` in `sidebar-social/utils.ts` formats the Course About messages from `CourseAboutData`.
- #181: `PathwaySidebar` calls `getShareLinks(socialCopy, CURRENT_PAGE_SHARE_TARGET)` with pathway copy (`messages.shareTwitterText` and so on, `pathwayName`) and renders `<ShareLinks links={socialLinks} />`. That is the "ready for other pages" of this PR's body: text passed in (`ShareCopy`) and no `CourseAboutData`.
- #182: `PathwayCourseModal` renders `CourseAboutBody` with `hideActions` and `shareUrl={courseShareUrl}`, where `getCourseAboutUrl(course)` is `resolveRouteByRole(courseAboutRole, { courseId: course.id })?.url ?? null`. The modal is open on the pathway page, so the current URL is the wrong thing to share. A missing route gives `null`, which hides the controls.
- #180: `CourseAboutBody` takes `shareUrl?: string | null`, calls `resolveShareTarget(shareUrl)` and passes `shareTarget` to `CourseAboutSidebarSlot`. That is the one caller of `resolveShareTarget` and the one source of a non-default `shareTarget` in the stack.
- The body of #179 says none of this: no pathway page, no modal, no link to #173.

### 2. Does it break existing plugins?

Status: open: Brian's question, answered from reading (nothing found that breaks one); not run
Rests on: `src/index.ts` and `package.json` at cf1158c17f and a7459724d7; `src/slots/CourseAboutSidebarSlot/index.tsx`, `src/slots/CourseAboutSidebarSocialSlot/index.tsx` and its `README.md`, `src/generic/share-links/utils.ts` and `types.ts`, `sidebar-social/SidebarSocial.tsx` at a7459724d7; `sidebar-social/utils.ts` and `types.ts` at cf1158c17f

- What a plugin can import: `package.json` has `"exports": { ".": "./dist/index.js" }`, so `src/index.ts` is the whole surface. At `master` it exports `catalogApp`, `catalogRoutes` and types. The diff adds one line there, `export type { ShareLink, ShareTarget } from './generic/share-links'`, and removes none.
- `SocialLink` and `SocialLinks`, the names removed, were never exported from `src/index.ts`; the social slot's README at `master` spelled the `SocialLink` interface out inline. `git grep` at the head finds neither name left anywhere.
- Slot ids unchanged: `org.openedx.frontend.slot.catalog.courseAboutSidebar.v1` and `org.openedx.frontend.slot.catalog.courseAboutSidebarSocial.v1`. The social slot's layout (`SocialStackLayout`) and default widget (`DefaultSocialLinksWidget`) are the same code but for the renamed component and its prop (`<ShareLinks links={resolved} />`).
- `socialLinks`, the social slot's prop and the default widget's option, keeps its name; `ShareLink` has the four fields `SocialLink` had (`id`, `destination`, `icon`, `screenReaderText`), so `CourseAboutSidebarSocialSlotProps` is the same shape plus one optional prop. The option still takes an array or a function.
- What the default links are: ids `twitter`, `facebook`, `email` in that order (the README's `link.id !== 'facebook'` example still works); the same three URL templates; the same messages with the same values (`sidebar-social/messages.ts` is not in the diff, so no message id moved).
- Added, both optional: `shareTarget` on both slots (entry 3).
- Two differences on the existing Course About page, neither one a plugin contract: the links are built on every render where `master` memoized them on `[courseAboutData, intl]`, so `socialLinks` is a new array each render; and when `window.location.href` is not an http(s) URL `getShareLinks` returns `[]`, where `master` still built the tweet and email links and gave Facebook `#`.
- Shipping: both slots are in every published version from `v1.0.0-alpha.1` (the first tag containing 5e4948f, #137); npm's latest is `1.0.0-alpha.11`. `shareTarget`, `ShareLink` and `ShareTarget` are new in this PR.

### 3. `shareTarget` is a new prop on two public slots, and nothing in this PR passes one

Status: open: Brian's to weigh; nothing drafted
Rests on: `src/slots/CourseAboutSidebarSlot/index.tsx` and `README.md`, `src/slots/CourseAboutSidebarSocialSlot/index.tsx` and `README.md`, `src/course-about/CourseAboutPage.tsx` lines 72 and 90 at a7459724d7; `src/course-about/CourseAboutBody.tsx` at f385673dc1

- New in this PR, not pre-existing: `shareTarget?: ShareTarget` in `CourseAboutSidebarSlotProps` and `CourseAboutSidebarSocialSlotProps`, passed to both `<Slot>`s, documented in both READMEs, with `ShareTarget` exported from `src/index.ts`.
- In this PR its value is always `{ kind: 'current-page' }`: `CourseAboutPage.tsx` renders `<CourseAboutSidebarSlot courseAboutData={courseAboutData} />` twice and passes nothing. The first other value comes with #180's `CourseAboutBody` and #182's modal (entry 1).
- The use case, from the code comment "forwarded so customizers can honour it": a widget in either slot that builds its own share link would otherwise use `window.location.href`, which in #182's modal is the pathway page.
- Once it lands it is slot API in the next alpha, a PR before anything can set it.

### 4. A `hidden` target unmounts the social slot

Status: open: Brian's to weigh; nothing drafted
Rests on: `src/course-about/course-sidebar/CourseSidebar.tsx` lines 15 to 17 and `sidebar-social/SidebarSocial.tsx` at a7459724d7; `src/slots/CourseAboutSidebarSlot/index.test.tsx` lines 97 to 102

- From this change: `CourseSidebar` renders `SidebarSocial` only when `shareTarget?.kind !== 'hidden'`, and `SidebarSocial` is what renders `CourseAboutSidebarSocialSlot`. So with a hidden target the `courseAboutSidebarSocial.v1` slot is not rendered at all, and a widget a site added to it goes with it. With the slot mounted and no links, the tooltip trigger, the `Stack` and the `Card.Divider` would be left on screen, which may be why.
- Not reachable in this PR (entry 3). In #182 it is reached when `resolveRouteByRole(courseAboutRole, ...)` finds no route.
- The test for it asserts the Facebook link is absent, not that the slot is.

### 5. `resolveShareTarget` has no caller in this PR, and checks more than its one later caller sends

Status: open: Brian's to weigh; nothing drafted
Rests on: `src/generic/share-links/utils.ts` lines 19 to 68 and `index.ts` at a7459724d7; `git grep resolveShareTarget` at a7459724d7, f385673dc1 and 3a5312f395; ChrisChV's thread https://github.com/openedx/frontend-app-catalog/pull/179#discussion_r4471320839

- In this PR `resolveShareTarget` is exported from the module and called only by its tests. Its one caller in the stack is #180's `CourseAboutBody`, and the one value that reaches it is #182's `resolveRouteByRole(...)?.url ?? null`: a route URL made by the app, or `null`.
- What it handles: `undefined`, `null`, blank, protocol-relative, absolute http(s), other schemes, free text, `/`, `./` and `../` paths resolved against `getSiteConfig().baseUrl`, and a same-origin check for paths that `new URL` folds onto another host (`/\evil.com`, a tab or newline before the slashes). The last part answers ChrisChV's comment of 2026-11-04. `getShareLinks` then validates the result again in `resolveHref`.
- About fifty lines (19 to 68) and 22 test cases for a value no user or plugin supplies anywhere in the stack.

### 6. Do the tests still cover what the removed ones did?

Status: resolved, no comment (for the baseline; no line-by-line parity table made)
Rests on: `sidebar-social/__tests__/utils.test.ts` and `SidebarSocial.test.tsx` at cf1158c17f; `src/generic/share-links/__tests__/shareLinks.test.tsx`, `sidebar-social/__tests__/SidebarSocial.test.tsx`, `src/course-about/CourseAboutPage.test.tsx`, and the two new slot tests at a7459724d7

- Removed: `utils.test.ts` (258 lines, 14 tests on `getTwitterShareUrl`, `getEmailShareUrl`, `getFacebookShareUrl`, `getSocialLinks`), whose functions are gone. Rewritten: `SidebarSocial.test.tsx`, nine tests to four. `CourseAboutPage.test.tsx`: three share tests merged into one.
- The new assertions are stricter than the old where they overlap: the old checked `toContain('twitter.com/intent/tweet')` and an encoded course name; the new parse the href and compare the decoded `text`, `u`, `subject` and `body` to the whole expected string. Ids, order, icons (by identity, where the old had `toBeDefined()`) and labels are covered in `shareLinks.test.tsx`.
- Dropped with no successor: "handles undefined course data gracefully", "handles empty strings in course data", "handles missing config values" (an undefined `siteName` and `COURSE_ABOUT_TWITTER_ACCOUNT`). "handles empty window.location.href" is replaced by tests of the new behavior (no links).
- New: both slots get their first tests (neither had one on `master`): a probe widget replacing `defaultContent` receives `socialLinks` and `shareTarget`. The default widget's `socialLinks` option, array or function, has no test at either end.

### 7. Small things from the pass, parked

Status: parked
Rests on: `src/generic/share-links/types.ts`, `ShareLinks.tsx` and `utils.ts`, `sidebar-social/SidebarSocial.tsx` at a7459724d7; `.releaserc`

- The new comments use words the codebase does not: "the Module's canonical order", "the Course About sidebar social Adapter", "a host supplies", "a hash-syncing host".
  Brian, reading in the viewer (2026-12-18): asked what `ShareCopy` is and called its comment (`src/generic/share-links/types.ts` lines 21–25) "very confusing". What it says, in the code's terms: `ShareCopy` is the six pieces of wording the caller of `getShareLinks` passes in (three screen-reader labels, the tweet text, the email subject, the email body); `twitterText` and `emailBody` are functions because their messages contain the URL, and `getShareLinks` calls both with the same `href` it puts in the Facebook link; `share-links/` has no messages file and never calls `intl`. `ShareCopy` is not exported from `src/index.ts`.
- The PR title, which becomes the squash subject, is `refactor(sharing): ...`. `.releaserc` lists `@semantic-release/commit-analyzer` with no rules of its own, and under its default rules a `refactor` commit makes no release; the PR adds two slot props and two exported types. Decided (Brian, 2026-12-18): not raised, "i think refactor is ok since the slot props aren't used yet". The titles above it: #180 `refactor(course-about): extract embeddable course content`, where `CourseAboutBody` gains `shareUrl` and nothing passes it (`git grep shareUrl` at f385673dc1 finds only `CourseAboutBody.tsx`); #181 `feat(pathways): add pathway detail page`, the first caller of `getShareLinks` outside Course About; #182 `feat(pathways): open course details in a modal`, the first non-default `shareTarget`.
- `SidebarSocial` drops `useMemo`; the comment gives the reason, picking up `#fragment` changes, which matters on #181's pathway page and not on Course About.
- Module placement: `src/generic/share-links/` is not re-exported from `src/generic/index.ts`, which re-exports six of the eight other modules in `src/generic/`; callers import `@src/generic/share-links`.
