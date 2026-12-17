# Review: openedx/frontend-app-learner-dashboard#881 — feat: Pathways warning in the unenroll modal of the learner dashboard [FC-0137]

https://github.com/openedx/frontend-app-learner-dashboard/pull/881

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

PR 4 of the four split out of openedx/frontend-app-learner-dashboard#875 (ChrisChV, open-craft fork) on 2026-10-28, and the top of the stack #879 → #880 → #881; #878 is separate. The body: "Only the last commit belongs to this PR", with a compare link `chris/course-card-pathways...chris/unenroll-pathways-warning`. Three commits: 4c24ac9131 (#879 as first opened), 37c79a2d7f (#880 as first opened), and its own, 8241af6b58, `feat: mention the pathway categories of the course in the unenroll modal` (5 files, +87/-15, all under `src/containers/UnenrollConfirmModal/` but one line pair in `src/data/services/lms/__mocks__/pathways.ts`). As a fork PR against `master` its diff on GitHub is the whole stack (52 files, +1793/-21).

2026-12-01, effort opened at Brian's word, right after his comment (entry 1). Head 8241af6b58, unchanged since 2026-10-28; base `master` at 162fad7fde; six checks pass, merge state behind, mergeable; review requested from kdmccormick and brian-smith-tcril, no review from anyone. The branch is out of step with both PRs under it (entry 2): it has neither #879's current head d8e42cf31e nor #880's 66397839b5.

What its own commit does (read from `git show 8241af6b58`, not run, suite not run, no code-quality pass; Brian has not said he read the code). In `ConfirmPane.jsx`: the header message `confirmHeader` ("Confirm Unenrollment") is removed and replaced for every course by `confirmHeaderWithCourse`, "Unenroll from {courseTitle}?"; when `useCoursePathways(cardId)` returns pathways with a `categoryLabelPlural`, the body is the new `confirmTextWithPathways` with the de-duplicated plural labels joined by `formatList(..., { type: 'conjunction' })`, otherwise the existing `confirmText`. The mock gains a seventh course with one pathway of each category.

2026-12-01 17:28 UTC: Brian reviewed at 8241af6b58, https://github.com/openedx/frontend-app-learner-dashboard/pull/881#pullrequestreview-6136405150, a comment review (not an approval), his own words, nothing drafted here: "Overall this looks great! / One small question about using the `FormattedMessage` component instead of the `formatMessage` hook, but otherwise this looks good to land!" One inline thread, on the `FormattedMessage` import in `ConfirmPane.jsx` (entry 3). GitHub read after it: review decision still review required, kdmccormick's review still requested and Brian's no longer, head unchanged.

2026-12-02 00:44 UTC: ChrisChV answered the `FormattedMessage` thread (entry 3): no functional difference, chosen for readability, the component where a message is only rendered as JSX children and the hook where a string is needed. Brian resolved the thread and at 20:33 UTC approved at 8241af6b58, https://github.com/openedx/frontend-app-learner-dashboard/pull/881#pullrequestreview-6158473653, his own words, no inline comments: "I'll land this one once the other PRs in the stack land and it's rebased!" GitHub read after it: review decision approved, head unchanged, merge state behind, mergeable, kdmccormick's review still requested, labels "product review" and "open-source-contribution", the one review thread resolved.

Waiting on: #879 and #880 landing, then ChrisChV's rebase of this branch (entry 2). A rebase moves the head past the approved SHA; `bin/review sync` then. Also open, and not Brian's to do: cassiezamparini's Figma update, asked for in Brian's edited comment, with no reply on the PR (entry 1).

2026-12-10 22:20 UTC: #878 landed (`master` is 73ed8b0f75) and this PR now conflicts with `master`, through the #879 commit it carries: `git merge-tree origin/master` against the head 8241af6b58 names `src/containers/Dashboard/index.jsx` and `src/containers/Dashboard/index.test.jsx`, the same two files as #879. Nothing else changed: head 8241af6b58, Brian's approval of 2026-12-02 stands. The rebase this was already waiting on covers it.

2026-12-11 05:23 UTC, from GitHub and a fetch of the PR head into the hub (no sync; the code worktree is still at 8241af6b58): ChrisChV force-pushed the branch on 2026-12-10 at 23:14 UTC, 8241af6b58 → e5237a9a9e, with no comment. It is a rebase onto the current heads of the two PRs under it, done before either landed: #879's head f9605debd3 and #880's head 10718c1f72 are both ancestors of e5237a9a9e, and above f9605debd3 the branch has three commits, #880's two (1b65259, 10718c1) and its own, e5237a9a9e. `git range-diff 8241af6b58^..8241af6b58 e5237a9a9e^..e5237a9a9e` reports the own commit as `=`, unchanged: the same five files, +87/-15. So entry 2's out-of-step is over for now. GitHub: mergeable, merge state clean (the conflict of 2026-12-10 is gone; `git merge-tree origin/master` at 73ed8b0f75 against the head merges cleanly), all six checks pass, review decision approved (Brian's approval of 2026-12-02 is still the latest review and still counted after the force-push), kdmccormick's review still requested, labels "product review" and "open-source-contribution", 48 files, +1759/-23 against `master`, the one thread resolved. #879 and #880 are both open (#880: head 10718c1f72, review required, kdmccormick's review requested, no effort here). Waiting on: #879 and #880 landing. If they land as squash merges, as #878 did, this branch still carries their unsquashed commits and needs another rebase before it can land; `bin/review sync` and the range-diff then.

2026-12-11 21:30 UTC, from GitHub only: nothing on this PR since the force-push of 2026-12-10; head e5237a9a9e, review decision approved. #879 moved to 36404fcacf on 2026-12-11 at 16:44 UTC (two commits answering Brian's review of 05:19 UTC), after this head was made, so this branch and #880 (10718c1f72, unchanged) are out of step with #879 again (entry 2). On #880 ChrisChV answered Brian's one thread and requested his review at 17:18 UTC. Waiting on: #879 and #880 landing, and the rebase after.

2026-12-12 03:10 UTC, from GitHub and a fetch into the hub: #879 landed at 03:03 UTC as a squash merge, 63408c7853 on `master`. As the 2026-12-11 05:23 UTC paragraph expected, this branch carries #879's commits unsquashed: `git merge-tree origin/master e5237a9a9e` conflicts in twenty files. Head e5237a9a9e, unchanged, review decision approved. Waiting on: ChrisChV's rebase of #880 and of this branch, and #880 landing.

2026-12-14 15:49 UTC, from GitHub only: no push, comment or review since. On 2026-12-13 at 10:37 UTC itsjeyd added the label "waiting on author". Head e5237a9a9e, conflicting with `master` (63408c7853, unchanged), all six checks pass, review decision approved, kdmccormick's review still requested. Waiting on: the same.

2026-12-15 05:01 UTC, from GitHub and the hub: nothing on this PR since itsjeyd's label of 2026-12-13. Head e5237a9a9e, conflicting with `master` (63408c7853, unchanged), check rollup success, review decision approved, kdmccormick's review still requested, label "waiting on author". #880 under it moved on 2026-12-14 at 21:35 UTC to 4c05df2de5: rebased onto #879's last unsquashed head 36404fcacf (not onto `master`), its two commits rewritten as e7cdb99 and 3474545, and a third on top, 4c05df2 `refactor: extract a generic InfoStrip component from the course card pathways strip`, ChrisChV's answer to Brian's comment there. 10718c1f72 is an ancestor of this head and 4c05df2de5 is not, so this branch carries #880's old commits and is out of step with #880 again (entry 2). Waiting on: #880 landing, then ChrisChV's rebase of this branch.

2026-12-15 15:43 UTC, from GitHub only: nothing on this PR since. Head e5237a9a9e, conflicting with `master`, all six checks pass, review decision approved, kdmccormick's review still requested, label "waiting on author". #880 under it is still at 4c05df2de5. Waiting on: the same.

2026-12-15 19:36 UTC, from GitHub only: nothing on this PR since. Head e5237a9a9e, conflicting with `master`, check rollup success, review decision approved, kdmccormick's review still requested, label "waiting on author". #880 under it is still at 4c05df2de5; Brian reviewed it again at 19:30 UTC (six suggestions on the strip, its record next door). Waiting on: the same.

2026-12-16 15:08 UTC, from GitHub only: nothing on this PR since. Head e5237a9a9e, conflicting with `master`, check rollup success, review decision approved, kdmccormick's review still requested, label "waiting on author". #880 under it moved on 2026-12-16 at 02:09 UTC to 68236e799e, one commit on 4c05df2de5 answering Brian's review there (its record next door); this branch is 3 commits ahead of and 6 behind that head, so still out of step with #880 (entry 2). Waiting on: the same.

2026-12-16 17:04 UTC, from GitHub only: nothing on this PR since. Head e5237a9a9e, conflicting with `master` (57caf19521; 19 commits ahead of it and 5 behind), check rollup success, review decision approved, kdmccormick's review still requested, label "waiting on author". #880 under it is still at 68236e799e, with nothing on it since ChrisChV's push and replies of 02:09 to 02:22 UTC. Waiting on: the same.

2026-12-16 19:05 UTC, from GitHub only: nothing on this PR since. Head e5237a9a9e, conflicting with `master` (57caf19521, unchanged), all six checks pass, review decision approved, kdmccormick's review still requested, label "waiting on author". #880 under it is still at 68236e799e; Brian reviewed it again at 18:53 UTC (five inline comments, its record next door). Waiting on: the same.

2026-12-16 20:26 UTC, from GitHub only: nothing on this PR since. Head e5237a9a9e, conflicting with `master` (57caf19521, unchanged), all six checks pass, review decision approved, kdmccormick's review still requested, label "waiting on author". #880 under it moved twice: a force-push at 19:37 UTC (68236e799e replaced by 00cc4c2460) and 084cccd597 on top at 20:11 UTC, ChrisChV's answers to Brian's 18:53 UTC review (its record next door); this branch is 3 commits ahead of and 7 behind that head, so still out of step with #880 (entry 2). Waiting on: the same.

2026-12-16 21:20 UTC, from GitHub only: #880 under it is approved by Brian at 084cccd597 (21:19 UTC, its record next door) and lands once ChrisChV rebases it onto `master` and CI passes. Nothing on this PR; head e5237a9a9e. Waiting on: the same, #880 landing and then this branch rebased.

2026-12-17 01:24 UTC, from GitHub and the hub: #880 under it was rebased onto `master` on 2026-12-16 at 22:39 UTC, 084cccd597 → 56e890a264, its five commits unchanged by `git range-diff`, all six checks passing, approved and mergeable (its record next door). Nothing on this PR; head e5237a9a9e, conflicting with `master` (57caf19521), review decision approved. 56e890a264 is not an ancestor of this head, so this branch still carries #880's old commits (entry 2). Waiting on: #880 landing, then ChrisChV's rebase of this branch.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-01 | 162fad7fde | 8241af6b58 | effort opened; the PR body and comments, the unenroll-modal discussion on #875, and `git show 8241af6b58` read once for what it changes; no line-by-line pass here, not run, suite not run; `ConfirmPane.jsx` read for the `FormattedMessage` question (entry 3); Brian's own read | comments, by Brian: his comment on the wording, https://github.com/openedx/frontend-app-learner-dashboard/pull/881#issuecomment-7318895583 (posted before the effort opened, edited 17:19 UTC), then a comment review with one inline thread, https://github.com/openedx/frontend-app-learner-dashboard/pull/881#pullrequestreview-6136405150 ("otherwise this looks good to land!"); 2026-12-02, same head, nothing new read here: ChrisChV's answer on the thread, the thread resolved by Brian, then approve (Brian, https://github.com/openedx/frontend-app-learner-dashboard/pull/881#pullrequestreview-6158473653, 20:33 UTC) |
| 2026-12-11 (UTC) | 73ed8b0f75 | e5237a9a9e | no sync (row added by hand; the code worktree stays at 8241af6b58), from a fetch into the hub: the force-push 8241af6b58 → e5237a9a9e; ancestry of #879's head f9605debd3 and #880's head 10718c1f72; `git range-diff` of the own commit across the rebase (`=`); `git merge-tree` against `master`; checks, review decision and thread state from GitHub. Nothing else read, not run | none: the own commit is unchanged, Brian's approval of 2026-12-02 stands |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Does the modal's wording match the design, and is it product-approved?

Status: posted https://github.com/openedx/frontend-app-learner-dashboard/pull/881#issuecomment-7318895583 (Brian, 2026-12-01 17:11 UTC, edited 17:19 UTC, his own words); the wording question is answered by his own edit, and what remains is a request to cassiezamparini to update the Figma
Rests on: src/containers/UnenrollConfirmModal/components/messages.js at 8241af6b58; the PR body; the #875 comments of 2026-10-07 to 2026-11-09

Brian's comment: "The text here doesn't match what is shown in Figma. Does the wording in this PR have product approval?" The Figma file was not read here.

Where the PR's wording comes from, on the public record (#875, read 2026-12-01 after the comment went up):

- 2026-10-08, cassiezamparini (https://github.com/openedx/frontend-app-learner-dashboard/pull/875#issuecomment-6057531807): use the Figma design but "incorporate the new text", naming each pathway and its category.
- 2026-10-08, ChrisChV: naming N pathways in the modal is a problem when a course is in many.
- 2026-10-12, cassiezamparini (https://github.com/openedx/frontend-app-learner-dashboard/pull/875#issuecomment-6120996849): a counted version, "This course is part of 1 bootcamp and 1 tutorial. ..."
- 2026-10-13, ChrisChV: counted category names need per-category plural forms entered by admins; proposes "This course is part of 2 learning experiences".
- 2026-10-13, cassiezamparini (https://github.com/openedx/frontend-app-learner-dashboard/pull/875#issuecomment-6142628448, the comment this PR's body links as "Ref"): keep the category names, drop the count, reuse the plural label: "Unenroll from Python for Data Science? / This course is part of bootcamps and tutorials you’re enrolled in. You’ll lose access to the course until you enroll again. Re-enrolling may put you in a different session, and your progress might not carry over." "Would the above be workable for the pilot?"
- 2026-10-13, rpenido: the decision log says no translations for the pilot, but a `title_plural` field. ChrisChV: "I will implement it this way."
- 2026-11-06, itsjeyd asks whether #878 to #881 can be considered approved from a product perspective; 2026-11-09, cassiezamparini: "Leaving this to @ChrisChV to answer :)". No answer after that on #875.

`confirmTextWithPathways` is that 2026-10-13 text word for word, with `{categories}` where it has "bootcamps and tutorials". Two differences from the quoted text, both in how it renders and neither in the message: the course title in the header is italic and in curly quotes (`courseTitle` in `ConfirmPane.jsx`, as on master's body text), and the category labels come out as stored (the mock has "Bootcamps", "Tutorials", "Certificates", capitalised).

So the wording is cassiezamparini's own proposal from the #875 thread, not the Figma text. The explicit product-approval question for the four PRs (itsjeyd, 2026-11-06) is unanswered.

2026-12-01 17:19 UTC: Brian edited the comment after reading the above. Added under the original two sentences: "Edit: Looks like this is the wording from https://github.com/openedx/frontend-app-learner-dashboard/pull/875#issuecomment-6142628448", the 2026-10-13 text quoted, then "@cassiezamparini if you could update the Figma so it matches that'd be wonderful!" So the comment no longer waits on ChrisChV for the wording's source; it asks cassiezamparini for a Figma update. The original question "Does the wording in this PR have product approval?" still stands in the comment, above the edit.

### 2. Where does this branch sit on the PRs under it?

Status: open: a fact for when the PRs under it move; nothing drafted
Rests on: the commit lists of #879, #880 and #881 on 2026-12-01

#881's commits are 4c24ac9131, 37c79a2d7f, 8241af6b58. #879's head is d8e42cf31e (`git merge-base --is-ancestor d8e42cf31e 8241af6b58` fails), so none of #879's review changes since it was opened are in this branch. #880's commits are 4c24ac9131, 37c79a2d7f, 66397839b5 (2026-11-19, `fix: place the "+N" pathways trigger right after the last visible label`), so #880's newest commit is not in this branch either, and #880 itself is not on #879's current head. The body's compare link is branch against branch, so it shows this PR's commit plus the reverse of whatever #880 has gained. A review of this PR alone is `git show 8241af6b58` until the branch is rebased.

2026-12-02: #879's head has moved again, to 564e722838 (7f83b3ed8b and a merge of master, both 2026-12-01), and this branch is unchanged. Brian's approval body puts the landing after this: "I'll land this one once the other PRs in the stack land and it's rebased!"

### 3. Why `<FormattedMessage>` in `ConfirmPane.jsx` and not `formatMessage`?

Status: posted https://github.com/openedx/frontend-app-learner-dashboard/pull/881#discussion_r4758130251 (Brian, 2026-12-01 17:24 UTC, his own words, on line 6 of `ConfirmPane.jsx`, the import); answered by ChrisChV on 2026-12-02 and resolved by Brian, no change asked for
Rests on: src/containers/UnenrollConfirmModal/components/ at 8241af6b58; `git grep '<FormattedMessage'` at 8241af6b58 and at master 162fad7fde; react-intl 10.1.24 `index.js` (from the #878 worktree's `node_modules`)

Nothing in the commit needs the component form.

- The only message values that are not strings are `courseTitle` (a `<span>`) in the header and in `confirmText`. Master's `ConfirmPane.jsx` already passed that same element through `formatMessage(messages.confirmText, { courseTitle })`, and `FinishedPane.jsx` beside it still does. react-intl's `formatMessage` returns a keyed node array for element values (`if (Array.isArray(chunks)) return toKeyedReactNodeArray(chunks)`), so it renders the same in JSX.
- `categories` is a string (`formatList` over strings), and the two button labels take no values.

What the choice costs in this diff: the commit drops `formatMessage` from the `useIntl()` destructure and rewrites all five call sites, including the two button labels (`confirmCancel`, `confirmUnenroll`) it otherwise had no reason to touch. `ConfirmPane.jsx` now differs from `ReasonPane.jsx` and `FinishedPane.jsx`, which use `formatMessage` throughout. Keeping `formatMessage` would have left the button lines alone and added `formatList` to the destructure.

Repo-wide: master has no `<FormattedMessage` in non-test `src` (43 non-test files use `formatMessage(`). At this head there are four files with it, all from this stack: `PathwayCard/index.tsx` and `CourseCard/components/CourseHeaderActions.tsx` (#879), `CourseCard/components/CourseCardPathways/index.tsx` (#880), and this one. So the evidence points to the author's habit in new code, not a need; why they chose it is not on the record anywhere read. It was not raised on #879, where the two uses are in new files with no siblings to differ from; here it rewrites existing lines.

Brian's comment: "Curious about the switch to using the `FormattedMessage` component here instead of the `formatMessage` hook. / I don't think the component is used anywhere on `master`, and I don't see anything the hook can't do." It is a question, not a change request; the review body calls it "one small question" and says the PR otherwise "looks good to land".

2026-12-02 00:44 UTC, ChrisChV's answer (https://github.com/openedx/frontend-app-learner-dashboard/pull/881#discussion_r4763150380): "Good question! There's no functional difference. The choice was about readability." In this component the messages are only rendered as JSX children, none is used as a string (an attribute such as `aria-label`, `placeholder` or `title`, or logic outside the render), and there "the declarative component is cleaner: it reads as "this message goes here", just like the rest of the JSX"; "The hook makes more sense when we actually need a string." He adds that it is a common pattern across Open edX MFEs, naming `frontend-app-authoring` and `frontend-app-learning`, "often together with the hook in the same file (component for rendered text, hook for strings)"; that claim was not checked here. So the reason is the author's preference, as the evidence above pointed to, now on the record.

Brian resolved the thread with no reply (when is not in the thread data; it was resolved on the GitHub read after his approval of 2026-12-02 20:33 UTC) and approved with the code as it is.
