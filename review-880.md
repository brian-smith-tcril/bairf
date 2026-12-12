# Review: openedx/frontend-app-learner-dashboard#880 — feat: Pathways in the learner dashboard course cards [FC-0137]

https://github.com/openedx/frontend-app-learner-dashboard/pull/880

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

Third of the PRs split out of openedx/frontend-app-learner-dashboard#875 (ChrisChV, open-craft fork), against `master`, in the stack #879 → #880 → #881 (both reviews next door). The body: "only the last commit belongs to this PR", with a compare link `chris/pathways-panel...chris/course-card-pathways`, and "Depends on" #879. What the body says it adds: an "Included in" strip at the top of the course cards with the pathways the course belongs to; the labels that do not fit entirely go to a "+N" popover at its end; and "This strip is a twin component of the course page strip implemented in" openedx/frontend-app-learning#2159. There is no backend: the cards show no strip until the body's `dev-pathways-dummy-data.patch` is applied (not downloaded). Declared TODOs: the backend, and the links to the pathway pages.

2026-12-11, effort opened on Brian's word, right after his comment (entry 1). Head 10718c1f72, which contains #879's head f9605debd3. Its own range is f9605debd3..10718c1f72: two commits, 1b65259 `feat: show the pathways of each course in the course cards` and 10718c1 `fix: place the "+N" pathways trigger right after the last visible label`, 19 files, +837/-8. Eight of the files are new under `src/containers/CourseCard/components/CourseCardPathways/` (`index.tsx` +67, `hooks.ts` +60, `MorePathwaysPopover.tsx` +50, `index.scss` +47, `messages.ts` +16 and three tests); the rest are two lines in `CourseCard/index.jsx`, the query hook, key and API function for a course's pathways, `usePathwayData.ts`, the mock data and their tests. Against `master` the PR is 44 files, +1672/-8, merge base 73ed8b0f75.

Read so far: the PR body, the three review threads, the own range's commit list and file stat, and lines 1 to 29 of `CourseCardPathways/index.tsx` (the hunk Brian's comment sits on). The diff is not read, nothing is run, and `npm ci` has not been run in the code worktree yet.

GitHub at 16:12 UTC: all six checks pass, mergeable, merge state blocked, review decision review required, review requested of kdmccormick and not of Brian, labels "product review" and "open-source-contribution", no approval from anyone. Three threads, all unresolved: rpenido's two of 2026-12-10 (`src/utils/icons/CardsStackIcon.tsx` line 16, "Do we have a standard Paragon icon for this one?"; `src/containers/PathwayCard/index.scss` line 10, "Do we have Bootstrap classes for that?"), both outdated and both on files of #879 as an earlier head carried them, each with ChrisChV's "It's solved in" #879, "I rebased this PR" as the last word (2026-12-10 22:23 UTC); and Brian's (entry 1), with no reply yet. Waiting on ChrisChV for entry 1. Not started: any pass over the own range.

2026-12-11 21:30 UTC, from GitHub and a fetch of the PR head into the hub (nothing read, no sync; the code worktree is at the head 10718c1f72, clean): ChrisChV answered entry 1's thread at 17:17 UTC with "Done!" (https://github.com/openedx/frontend-app-learner-dashboard/pull/880#discussion_r4891234814) and requested Brian's review at 17:18 UTC. openedx/paragon#4607 was updated at 17:17 UTC: its body now lists two use cases, the strip on course pages (openedx/frontend-app-learning#2159) and "Pathways strip in  Course Cards in `frontend-app-learner-dashboard`" with a link to this PR and two screenshots (not viewed); still open, no comments. GitHub: head 10718c1f72, unchanged, all six checks pass, mergeable, merge state behind, review decision review required, reviews requested of kdmccormick and Brian, three threads, all unresolved, entry 1's with ChrisChV's reply the last word. #879 under it moved to 36404fcacf at 16:44 UTC (two commits answering Brian's review there); 36404fcacf is not an ancestor of this head, so the branch is out of step with #879 again. Waiting on Brian: entry 1's thread, and the pass over the own range, which has not started.

2026-12-12 03:10 UTC, from GitHub and a fetch into the hub: #879 landed at 03:03 UTC, Brian's squash merge of its head 36404fcacf, 63408c7853 on `master`. This branch still carries #879's commits unsquashed and only up to f9605debd3, so `git merge-tree origin/master 10718c1f72` conflicts in twenty files (eleven add/add in the files #879 added, nine by content, among them `api.ts`, `src/data/hooks/queryHooks.ts` and `Dashboard/index.scss`). After the rebase the two interfaces #880's `usePathwayData.ts` still declares are in `src/data/services/lms/types.ts` on `master`. Head 10718c1f72, unchanged, review decision review required. Waiting on ChrisChV: the rebase onto `master`. Waiting on Brian: entry 1's thread; the pass over the own range is better started after the rebase.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-11 | 73ed8b0f75 | 10718c1f72 | effort opened after Brian's comment: the PR body, the three review threads, the own range's commit list and file stat (f9605debd3..10718c1f72), `CourseCardPathways/index.tsx` lines 1 to 29 (the comment's hunk), openedx/paragon#4607, CI checks. The diff not read, not run, suite not run | comment review by Brian, https://github.com/openedx/frontend-app-learner-dashboard/pull/880#pullrequestreview-6302102274 (16:10 UTC, before the effort opened): one inline comment (entry 1) |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Is the course card strip another use case for the `InfoStrip` component proposed in openedx/paragon#4607?

Status: posted https://github.com/openedx/frontend-app-learner-dashboard/pull/880#discussion_r4890390047 (Brian, 2026-12-11 16:10 UTC, his own words, nothing drafted here, on `CourseCardPathways/index.tsx` line 29 at 10718c1f72; a comment review with no body, https://github.com/openedx/frontend-app-learner-dashboard/pull/880#pullrequestreview-6302102274). Answered by ChrisChV, 2026-12-11 17:17 UTC, "Done!"; thread unresolved.
Rests on: `src/containers/CourseCard/components/CourseCardPathways/index.tsx` lines 1 to 29 at 10718c1f72, which is the comment's hunk and all Claude read of the file (what Brian read before posting was not watched); openedx/paragon#4607 as read on 2026-12-11 16:11 UTC.

Brian's comment, posted before this effort opened and recorded from GitHub, verbatim:

> Could we update https://github.com/openedx/paragon/issues/4607 to include this as another use case for the proposed `InfoStrip` component?

Line 29 is the `CourseCardPathways` component's declaration. The comment asks for the Paragon issue to be updated. It does not ask this PR to change its strip or to build on a shared component, which is what the generic info strip thread on openedx/frontend-app-learning#2159 asked of that PR (https://github.com/openedx/frontend-app-learning/pull/2159#discussion_r4685559184).

openedx/paragon#4607 as it stands: "Proposal: new InfoStrip component", filed by ChrisChV on 2026-12-08, open, no labels, no comments, not edited since. It names openedx/frontend-app-learning#2159 as where the pattern came from and no other use, and describes "a full-width strip with a label followed by a single row of items", the items "separated by vertical dividers", with a "+N" popover for the ones that do not fit.

What this PR has beside it, from the file stat and the hunk only: its own `hooks.ts`, `MorePathwaysPopover.tsx` and `index.scss` under `CourseCardPathways/`, not shared with anything; in `index.tsx` each label after the first is preceded by a `•` in an `mx-2` span, where #4607 says vertical dividers, and each label takes an inline `color` from `pathway.pathway.categoryTextColor`; and the strip sits at the top of a course card, not across the page. Whether those are differences the proposed component would have to cover is not looked into and not raised with anyone.

2026-12-11 17:17 UTC, answered: ChrisChV replied "Done!" on the thread (https://github.com/openedx/frontend-app-learner-dashboard/pull/880#discussion_r4891234814). openedx/paragon#4607, read on 2026-12-11 21:30 UTC: updated at 17:17 UTC, its body now has "there are currently two use cases", the course pages strip of openedx/frontend-app-learning#2159 and "Pathways strip in  Course Cards in `frontend-app-learner-dashboard`" with a link to this PR and two screenshots (not viewed); open, no labels read, no comments. Its "Current behavior (MFE implementation)" list still says the items are "separated by vertical dividers", which is the course pages strip; the differences noted above are not in it. Thread unresolved, not outdated.
