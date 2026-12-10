# Review: openedx/frontend-app-learning#2292 — feat!: let sidebar widgets check their own availability

https://github.com/openedx/frontend-app-learning/pull/2292

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

No pass over the diff yet. On 2026-12-10 Brian posted an opening comment at head fcb6d0136e (ledger 1): in favour of the change at a high level, and asking for the PR to be split into two commits. He picks the review back up on 2026-12-11.

The requested split rewrites the branch, so the next session starts with `bin/review sync frontend-app-learning-2292` before any reading. `npm ci` has not been run in the code worktree.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-10 | 817d7a41f1 | fcb6d0136e | | |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Can the discussions sidebar removal be a separate commit from the availability check?

Status: posted https://github.com/openedx/frontend-app-learning/pull/2292#issuecomment-7600801446
Rests on: the PR's single commit at head fcb6d0136e; no files read.

Brian's comment, posted 2026-12-10 as a conversation comment (not a review thread), verbatim:

> High-level I'm a huge fan of  this!
>
> One small thing that would be nice for reviewing/future bisecting: could you split this into 2 commits so the discussions sidebar removal part is separate from the availability check stuff?

No answer from the author yet.
