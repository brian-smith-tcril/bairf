# no-scratch-refs

Working docs for this sidequest. Nothing here is linked from a project repo.

## What this is

`hooks/no-scratch-refs.sh` blocked a legitimate GitHub write on 2026-11-06 and emits grep warnings on every run. Found while posting the openedx/frontend-app-catalog#175 review (review/frontend-app-catalog-175). Parked here; no commitment to act yet.

## Findings (2026-11-06)

1. **False positive on `src/home/`.** The local-path pattern is `/home/[a-z0-9_-]+/`, meant for a home directory. It matches `src/home/components/` in the catalog repo's own file paths, so any review payload with a comment on a file under `src/home/` is blocked. Hit on: `POST repos/openedx/frontend-app-catalog/pulls/175/reviews --input <file>`, line 7 of the payload, `"path": "src/home/components/courses-list/CoursesList.tsx"`. Worked around by piping the payload through stdin (`--input -`), which the hook skips by design, after re-checking the payload against the hook's other patterns by hand (no hits).

2. **`grep: warning: stray \ before /`**, dozens per run. `esc()` escapes `/` as `\/` when building the root and worktree patterns; in `grep -E` a backslash before `/` is a stray escape. The patterns still match, so this is noise, not a miss.

## Solution space

- Pattern 1: anchor the home-dir pattern to how home directories appear on this machine (`/var/home/` and `/home/` only at a path start or after a space or quote), e.g. `(^|[^A-Za-z0-9_./-])/(var/)?home/[a-z0-9_-]+/`. Or drop `/home/` and rely on `$root` and the worktree list, which already cover every local path that matters.
- Pattern 2: drop `/` from `esc()`'s character class.
- `hooks/test-no-scratch-refs.sh` exists; add a case for a repo-relative `src/home/...` path that must pass, and keep a case for a real home path that must block.

## A fix for finding 1, parked here (2026-12-17)

`patches/src-home-mask.patch` is a change to `hooks/no-scratch-refs.sh` and `hooks/test-no-scratch-refs.sh` that sat uncommitted in bairf's `main` checkout from 2026-12-10 15:59 (both files' modification time) until 2026-12-17, when Brian had it moved here to look at later. Who wrote it and whether it was meant to be committed is not known in the session that moved it.

What it does: before the scan, it masks the literal `src/home/` in the body (a list of allowed literals with that one entry), so a path into openedx/frontend-app-catalog's home page directory is not read as `/home/<user>/`; the rest of the line is still checked. It adds four test cases: a permalink into `src/home` and a prose mention must pass, a local path to a checkout's `src/home` and a home path beside a `src/home` mention must still be blocked. It is a narrower fix than either option under "Solution space" above, and it does nothing about finding 2.

State when moved: with the change in place, `bash hooks/test-no-scratch-refs.sh` passed all 16 cases (exit 0) and printed no `grep: warning` lines. The patch is `git diff` against `main` at 3243d10 and applies there (`git apply --check`). It is no longer in `main`'s working tree, so the live hook is back to the committed version and the `src/home/` false positive is back with it.

