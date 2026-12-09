# Review: openedx/frontend-base#351 — feat: keep the course bars when the header is replaced

https://github.com/openedx/frontend-base/pull/351

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

2026-12-09 20:53 UTC. Brian approved at 20:50 UTC ("Thank you! LGTM!", https://github.com/openedx/frontend-base/pull/351#pullrequestreview-6269010205) while this effort was being opened; the PR is open, not merged, merge state clean, review decision approved, no auto-merge, five checks pass. The PR is arbrandes's answer to openedx/frontend-base#347, which Brian filed on 2026-11-09 out of the openedx/frontend-app-learning#2159 review: one commit, three files, the two bar `<Slot>`s move from `Header` to `DefaultLayout` with ids and default DOM order unchanged, plus a new `shell/DefaultLayout.test.tsx`. No comments or review threads on the PR; no comments on the issue.

Claude's read of the whole diff, made after the approval and not seen by Brian before it (nothing run; the code worktree has no `npm ci`): the change does what #347 asked. One case it changes is not named in the issue, the PR body or the tests (entry 1): on a route whose matched branch carries both a chromeless role and a course-bar role, the course tabs were hidden with the `Header` widget and now render. The one such route in the `openedx` org is Discussions' sidebar route, and Brian's answer the same day is that Discussions is losing that route: openedx/frontend-app-discussions#891, with the draft openedx/frontend-app-discussions#896 removing the route and the chromeless role. Brian's decision the same day: he lands the PR as is, with no word on it about entry 1. He merged it on 2026-12-09 at 20:56 UTC as 16284581f8. Smaller, for the record only: a site that swaps the layout of `org.openedx.frontend.slot.layout.main.v1` or renders the exported `Header` itself loses both bars (entry 2), and what the PR took from #347's plan and open question (entry 3). Nothing drafted.

Closed 2026-12-09: merged.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-09 | 0a81802ad1 | a6588073db | whole diff (3 files), after Brian's approval; openedx/frontend-base#347 body; the PR body, commit, checks and reviews; at the head: `shell/{app.ts, index.ts, Shell.tsx, constants.ts}`, `shell/header/{index.ts, app.tsx}` (the two bar widgets), `shell/header/course-bar/{utils.ts, navigation/CourseTabsNavigation.tsx}`, `runtime/slots/utils.ts` (conditions), `runtime/config/index.ts` (active roles), `runtime/react/hooks/useActiveRouteRoleWatcher.ts`, ADR 0016; `origin/main` 1479b7ade0 (3 commits ahead, none touching the PR's files); openedx/frontend-app-discussions master cf74cb2972 `src/{app.ts, routes.tsx}`; openedx/frontend-app-learning master 817d7a41f1 `src/provides.ts`; code search of the `openedx` org for four identifiers. Not run, suite not run, ADRs 0009, 0013 and 0018 not re-read | approve (Brian, 20:50 UTC, before this pass's findings); entry 1 open |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. A route that is both chromeless and a course-bar route now shows the course tabs

Status: resolved, no comment: Brian lands the PR as is (2026-12-09); Discussions is losing the chromeless route (openedx/frontend-app-discussions#891, draft #896)
Rests on: shell/{DefaultLayout.tsx, app.ts}, shell/header/{Header.tsx, app.tsx}, shell/header/course-bar/{utils.ts, navigation/CourseTabsNavigation.tsx}, runtime/slots/utils.ts, runtime/react/hooks/useActiveRouteRoleWatcher.ts at a6588073db; openedx/frontend-app-discussions master cf74cb2972 src/{app.ts, routes.tsx}; `gh search code --owner openedx` for `providesChromelessRolesId` and `providesCourseBarRolesId` (2026-12-09)

How it works on main: the shell's `Header` widget (`org.openedx.frontend.widget.header.main.v1`, `shell/app.ts`) has the condition `isChromeVisible`, false when any active role is listed under `providesChromelessRolesId`. The two bar slots are rendered by `Header`, so on a chromeless route neither bar slot exists, whatever its widgets' own conditions say. The bar widgets' conditions (`shell/header/app.tsx`) are `isCourseBarRoute()` for the tabs and `authenticated` plus `isCourseBarMasqueradeRoute()` for the masquerade bar; neither looks at chromeless roles.

After the PR: `DefaultLayout` renders the two bar slots unconditionally, so each bar shows whenever its own condition passes. The active route roles are the union over the matched branch (`useActiveRouteRoleWatcher` walks `useMatches()` and collects every match's `handle.roles`), so a parent route's course-bar role and a child route's chromeless role are both active at once.

Where that happens: Discussions. `src/app.ts` provides `[providesCourseBarRolesId]: [discussionsRole]` and `[providesChromelessRolesId]: [discussionsSidebarRole]`; in `src/routes.tsx` the `sidebar` route (role `discussionsSidebarRole`) is a child of the `discussions` route (role `discussionsRole`), with a `:courseId/*` child of its own. On `/discussions/sidebar/<course id>/...` both roles are active: `isChromeVisible()` is false, `isCourseBarRoute()` is true. On main that page has no header, footer or tabs; with this PR `CourseTabsNavigation` renders above the sidebar content (it reads `courseId` from `useParams()` and fetches the course metadata), inside the iframe Learning's discussions sidebar embeds. The masquerade bar stays away there: Discussions lists no masquerade roles. From reading; not run in either repo.

How wide: code search of the `openedx` org finds `providesChromelessRolesId` provided by frontend-app-authn and frontend-app-discussions only, and `providesCourseBarRolesId` by communications, discussions, instructor-dashboard and learning; Discussions is the one app in both lists. Learning provides no chromeless roles (`src/provides.ts` at 817d7a41f1).

Where this came from: #347's plan said "a chromeless route still shows no bars; worth a test", reasoning from the route-role conditions alone. That holds for a route with only a chromeless role; it does not hold for a branch carrying both. The PR's two tests cover the default order and the header replacement; neither sets a chromeless role, and frontend-base has no test that mentions chromeless at all.

Ways to keep "chromeless means no bars":
- The two bar widgets' conditions also check chrome visibility: `callback: () => isChromeVisible() && isCourseBarRoute()` in `shell/header/app.tsx`, with `isChromeVisible` moved out of `shell/app.ts` to where both files can import it, and a chromeless case in `DefaultLayout.test.tsx`. The same mechanism the header and footer use. It covers the shell's two widgets only: a widget an app adds to a bar slot is hidden on chromeless routes today and would need its own condition after.
- `DefaultLayout` renders the two bar slots only while chrome is visible. Keeps main's behaviour for every widget in those slots, but `DefaultLayout` has no role awareness today; conditions are a widget mechanism.
- Discussions stops nesting the sidebar route under the route that carries `discussionsRole`. Leaves the shell change as is and fixes the one known case app-side; the next app with the same nesting meets it again.
Size of the first: two condition lines, one moved function, one test case, all in lines this PR's change makes reachable.

Brian, 2026-12-09, on hearing this: "discussions is losing the chromeless render, arbrandes mentioned that in an issue somewhere". Checked the same day: openedx/frontend-app-discussions#891, "Render the in-context sidebar as a widget, not an iframe" (arbrandes, 2026-11-30, open, no comments): "The chromeless route goes away, with the `org.openedx.frontend.role.discussionsSidebar` role". The PR for it is openedx/frontend-app-discussions#896 (arbrandes, opened 2026-12-09 19:39 UTC, draft, head faf82417d8): at that head `src/app.ts` provides only `[providesCourseBarRolesId]: [discussionsRole]` and `src/routes.tsx` has no `sidebar` route. It depends on openedx/frontend-app-learning#2292 (draft). After #896 no app in the org is in both lists. What remains (Claude's reading, not Brian's): until #896 merges, a frontend-base release carrying this PR puts the tabs in the sidebar iframe (Discussions master installs `^2.0.0-alpha.20 || 0.0.0-dev`), and any later route nested the same way would meet the same thing.

Decided (Brian, 2026-12-09): land #351 as is; the chromeless case is not raised on the PR. His reasoning: Discussions is losing the chromeless render, so the one route this touches is going away. Not to be re-raised.

### 2. Layout swaps and direct `Header` use lose the bars

Status: open: for the record, Claude's read; no known user
Rests on: shell/{Shell.tsx, DefaultLayout.tsx, index.ts}, shell/header/index.ts, index.ts at a6588073db; `gh search code --owner openedx` for `slot.layout.main.v1` and `widget.header.main.v1` (2026-12-09: only frontend-base itself)

The PR body names one case a site must change: a replacement header that renders the two bar slots itself now shows them twice. The mirror case is not named: before, anything that rendered `org.openedx.frontend.slot.header.main.v1` or the exported `Header` component (root `index.ts` re-exports `shell`, which exports `Header` and `DefaultLayout`) got both bars with it; after, a replacement for `DefaultLayout` (the `layout` of `org.openedx.frontend.slot.layout.main.v1` in `Shell.tsx`) that renders the header slot, or code rendering `<Header />`, has no bars until it renders the two slots itself. Code search of the `openedx` org finds no site or app doing either. Whether this is "breaking" in the alpha period is Brian's call: the bar slots and the `Header` export are already released (v2.0.0-alpha.21 has them); the move is new in this PR.

### 3. What the PR took from #347

Status: resolved, no comment (Brian approved as is)
Rests on: openedx/frontend-base#347 body; the PR body and commit a6588073db; docs/decisions/0016-shell-layout-replacement-seams.rst at a6588073db

The open question (bump `header.main.v1` to `v2`?) got no discussion on the issue; the PR takes the no-bump side as #347 described it: a `feat:` whose commit body and PR body name the double-render case. Of the plan's "consequences to check": the header replacement leaving the bars is tested; the chromeless check and its test are entry 1; the ADR 0016 note is not in the PR (no docs change). The diff is the plan's two-line move plus `Header` losing its fragment; ids, default widgets and DOM order are as before, and the first test asserts the order header, masquerade bar, course navigation bar, content and that neither bar is inside `<header>`.
