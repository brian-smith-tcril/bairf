# Review: openedx/frontend-app-learning#2292 — feat!: let sidebar widgets check their own availability

https://github.com/openedx/frontend-app-learning/pull/2292

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

No pass over the diff yet. On 2026-12-10 Brian posted an opening comment at head fcb6d0136e (ledger 1): in favour of the change at a high level, and asking for the PR to be split into two commits. arbrandes force-pushed the split at 21:28 UTC and answered "@brian-smith-tcril, done!" (https://github.com/openedx/frontend-app-learning/pull/2292#issuecomment-7601047090): 0ff952cff7, `feat!: remove the discussions sidebar widget` (41 files, +61/-1100), then 41a852fb51, `feat!: let sidebar widgets check their own availability` (13 files, +470/-58), on the same base 817d7a41f1. The new head's tree is the old head's tree (9cda951611 for both fcb6d0136e and 41a852fb51), so the split changed no content. Read from GitHub at 22:03 UTC: all six checks pass, review decision review required, merge state blocked, reviews requested of Brian and diana-villalvazo-wgu, no review or thread from anyone. He picks the review back up on 2026-12-11.

The split rewrote the branch, so the next session starts with `bin/review sync frontend-app-learning-2292` before any reading (the code worktree is at fcb6d0136e). `npm ci` has not been run in the code worktree.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-10 | 817d7a41f1 | fcb6d0136e | | |
| 2026-12-11 | 817d7a41f1 | 41a852fb51 | | |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Can the discussions sidebar removal be a separate commit from the availability check?

Status: posted https://github.com/openedx/frontend-app-learning/pull/2292#issuecomment-7600801446
Rests on: the PR's single commit at head fcb6d0136e; no files read.

Brian's comment, posted 2026-12-10 as a conversation comment (not a review thread), verbatim:

> High-level I'm a huge fan of  this!
>
> One small thing that would be nice for reviewing/future bisecting: could you split this into 2 commits so the discussions sidebar removal part is separate from the availability check stuff?

Answered 2026-12-10 21:28 UTC by arbrandes, "@brian-smith-tcril, done!" (https://github.com/openedx/frontend-app-learning/pull/2292#issuecomment-7601047090), with a force-push to 41a852fb51: 0ff952cff7 is the discussions sidebar removal and 41a852fb51 the availability check, and the head's tree is unchanged from fcb6d0136e's (9cda951611). Neither commit read.
