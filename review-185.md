# Review: openedx/frontend-app-catalog#185 — fix: preserve facet term keys in catalog search responses [FC-0137]

https://github.com/openedx/frontend-app-catalog/pull/185

The record of this review. The state is rewritten, never appended; the passes table and the ledger grow. A comment on the PR is what the author should act on or answer; everything else is a ledger entry.

## State

PR 3 in the stack split out of openedx/frontend-app-catalog#169 (rpenido, open-craft fork): #175, then this, then the drafts #176, #177, #178. It is the fix Brian asked to have broken out of #175 on 2026-11-06 (that review's comment 6 and entries 2 and 12): on master `fetchCatalogSearch` returns `camelCaseObject(data)`, which rewrites the keys under `aggs.<facet>.terms`, and `transformAggregationsToFilterChoices` sends each key back as the filter value, so a facet value lodash alters never matches. The PR is #175's sixteen commits plus one of its own, e5407d9fd3, `fix: preserve facet term keys in catalog search responses` (`src/data/catalog-search/api.ts` +6/-4, `__tests__/catalogSearch.test.tsx` +26); the body says "This is stacked on #175. Review only the last commit." As a fork PR against `master` its diff on GitHub is all of #175 plus the fix (42 files).

Carried from the #175 review. The order is settled (Brian, 2026-11-17, #175's entry 12): #175 lands first and nothing is said to rpenido about it. That entry had this PR reviewed after #175 lands; Brian started the effort on 2026-12-01 instead, after approving #175 (https://github.com/openedx/frontend-app-catalog/pull/175#pullrequestreview-6133238131), because the only changes he suggested there are README changes, which do not touch this PR's two files. The bug is pre-existing on master and on `release/ulmo` and `release/verawood`, where the line is in `src/data/course-list-search/api.ts` on `@edx/frontend-platform`, so a backport is a hand-written patch (checked 2026-11-17, not re-checked).

2026-12-01, effort opened and first pass (Claude's read of e5407d9fd3; not run, suite not run; Brian has not read it). Head e5407d9fd3, sitting on #175's current head c3126bf2ce; base `master` at 56bc146b91; all six checks pass, merge state clean, Brian's review requested, no review or comment from anyone but the bot. The fix does what the body says and its test would fail without it (entry 1). Nothing found to ask for. For Brian: his own read, whether to run it (entry 2 has which facet values are affected and what is not known about the backend), the small things in entry 3, and whether a backport is wanted. When #175 merges this branch needs a rebase onto master, after which GitHub's diff is the one commit.

2026-12-01 15:55 UTC: Brian approved at e5407d9fd3, https://github.com/openedx/frontend-app-catalog/pull/185#pullrequestreview-6134890663, his own words, nothing drafted here: "LGTM! I'll merge this once #175 lands!" No inline comments. He had read the fix (entry 1) and decided the test stays as it is (entry 3); it was not run locally by him or here. GitHub read after it: review decision approved, no review request open, head and checks unchanged, merge state clean. Waiting on #175: rpenido takes or leaves the README suggestions there, Brian merges it, this branch is rebased onto master, and Brian merges this. The effort closes when this lands.

2026-12-01 17:39 UTC: #175 landed, squash-merged by Brian as adb7edf4e2 on `master`. Just before it (17:38 UTC) this branch was force-pushed from e5407d9fd3 to fdff8fab36: the same fix commit (range-diff `=`) on top of #175's last head a412eb4efd, which added the four README lines rpenido took from Brian's suggestions. Because #175 went in as a squash, this branch does not contain `master`'s tip: GitHub read at about 17:50 UTC is 42 files changed, merge state dirty, mergeable conflicting, review decision still approved. It needs a rebase onto `master` (adb7edf4e2), after which its diff is the one commit, two files. Then the merge, which is Brian's. The effort closes when this lands.

2026-12-01 17:48 UTC: landed. rpenido rebased the branch onto `master` (adb7edf4e2) at 17:44 UTC, head a6a06c948c: one commit, two files, and `git range-diff e5407d9fd3~1..e5407d9fd3 a6a06c948c~1..a6a06c948c` reports it as `=`, the commit Brian approved. Brian squash-merged it as a734c56e18 (tree equal to the head's tree); it is in release 1.0.0-alpha.7 (the semantic-release bot's comment, 17:49 UTC). No comment or review after the approval. Entry 2 was never needed (the fix was not run by Brian or here) and entry 3 stays as decided: nothing raised. A backport to `release/ulmo` or `release/verawood` was not discussed after the approval and nothing is planned here. Brian's word to close this effort: 2026-12-01.

Closed 2026-12-01: merged.

## Passes

One row per pass. `bin/review sync` appends the row with the new head; scope (whole diff, named files or commits) and outcome (none, comments, approve, request changes) are filled in by hand. Since the last pass: `git diff <previous head>..<head>` in the code worktree, or `git range-diff` across a rebase.

| date | base | head | scope | outcome |
|------|------|------|-------|---------|
| 2026-12-01 | 56bc146b91 | e5407d9fd3 | the PR's own commit, `git diff c3126bf2ce..e5407d9fd3` (two files), line by line; `api.ts` and `catalog/utils.ts` at the head, the `Aggregations` type, every `terms:` fixture in `src`; frontend-base's `camelCaseObject` and a run of lodash 4.18.1's `camelCase` over nineteen facet values (from the #175 worktree's `node_modules`); the PR body and comments; #175's entries 2 and 12; not run, suite not run; Brian's own read of the fix the same day | approve, by Brian: https://github.com/openedx/frontend-app-catalog/pull/185#pullrequestreview-6134890663 ("LGTM! I'll merge this once #175 lands!"), no comments |
| 2026-12-01 | adb7edf4e2 | fdff8fab36 | the branch moved onto #175's last head a412eb4efd; `git range-diff e5407d9fd3~1..e5407d9fd3 fdff8fab36~1..fdff8fab36` reports the PR's own commit as `=` (unchanged); nothing else read, not run | none; Brian's approval of e5407d9fd3 still shows as the review decision |
| 2026-12-01 | adb7edf4e2 | a6a06c948c | the rebase onto `master`: range-diff against the approved e5407d9fd3 reports `=`; read after the merge | none; merged by Brian at 17:48 UTC as a734c56e18 (squash) |

## Ledger

One entry per question, newest last: `### N. <question>`, a `Status:` line, a `Rests on:` line, then what was found, why no comment was needed, or what was posted. Status is one of: open; resolved, no comment; posted <thread url>; parked; stale. "Rests on" names the files and the head SHA the answer was reached at; a pass marks an entry stale when those files changed since.

### 1. Does e5407d9fd3 fix the bug, and does its test pin it?

Status: resolved, no comment (Brian, 2026-12-01): he read the fix and it looks good to him, and he is ready to approve. Before that: nothing to ask for on Claude's read the same day
Rests on: `git show e5407d9fd3`; src/data/catalog-search/api.ts, src/catalog/utils.ts and src/data/catalog-search/types.ts at e5407d9fd3; `@openedx/frontend-base` `dist/runtime/utils.js` (`modifyObjectKeys`, `camelCaseObject`) in the #175 worktree's `node_modules`

The change is one line in `normalizeCatalogSearchResponse`: `terms: facet.terms` after `...camelCaseObject(facet)` (`api.ts` line 37), so each facet's `terms` map is the backend's own object and its keys are no longer passed through lodash `camelCase`; the doc comment above the function is reworded to name `terms` beside `labels`. `transformAggregationsToFilterChoices` (`src/catalog/utils.ts` lines 36-46) is unchanged and uses each term key as the filter `value`, which is what goes back to the backend. `camelCaseObject` is `modifyObjectKeys(object, camelCase)` and recurses into every object value, so before this commit the keys under `terms` were rewritten; that is the bug the body describes.

The test, "should preserve kebab-case aggregation term keys", posts through the mocked client and asserts `result.aggs.category.terms` equals `{ 'professional-certificate': 1 }` and `result.aggs.org.terms` equals `{ 'open-edx': 1 }`. Both would be `professionalCertificate` and `openEdx` without the line, so the test fails without the fix and its title matches its assertions. It goes through `fetchCatalogSearch`, not the normalizer alone, which is the function callers use.

### 2. Which facet values does master get wrong, and what does a manual test need?

Status: resolved, no comment: the PR landed on 2026-12-01 without a manual run by Brian or here. Before that: open, for Brian if he runs it; nothing drafted
Rests on: `node -e` with `lodash/camelCase` 4.18.1 from the #175 worktree's `node_modules` (2026-12-01); src/catalog/utils.ts at e5407d9fd3; the PR body's testing instructions

Run, not reasoned (#175's entry 2 had this from lodash's documented cases only). Altered by `camelCase`: `OpenedX` to `openedX`, `MITx` to `miTx`, `HarvardX` to `harvardX`, `open-edx` to `openEdx`, `professional-certificate` to `professionalCertificate`, `zh_HANS` to `zhHans`, `zh-cn` to `zhCn`, `es-419` to `es419`, `pt-br` to `ptBr`, `no-id-professional` to `noIdProfessional`, `Bootcamp` to `bootcamp`. Unchanged: `edX`, `en`, `es`, `audit`, `verified`, `honor`, `credit`, `professional`. So on master it is not only slugs with a hyphen: any org with a capital after the first letter, any language code with a region or script, and the `no-id-professional` mode are sent back altered.

Two kinds of alteration, which may not fail alike. A case-only change (`OpenedX` to `openedX`, the org of Tutor's demo course) fails only if the backend's filter match is case-sensitive; a dropped separator (`pt-br` to `ptBr`) fails on any exact match. Whether edx-search's filter on Tutor's default engine is case-sensitive was not checked, so whether the stock demo course shows the bug on master is not known. The body's testing step asks for "an org or category slug that camelCase would alter" and gives no example value.

Also changed by the fix, not in the body: the filter choice labels. `transformAggregationsToFilterChoices` builds each label from the same key, `capitalize(termKey)` or, for the `language` facet, `Intl.DisplayNames` on the code. With verbatim keys a language such as `pt-br` reaches `Intl.DisplayNames` as a real code where master passed `ptBr`, and a slug such as `open-edx` is labelled from the slug where master labelled `openEdx`. Read from the code; the labels were not seen rendered. And `displayData.aggs.<facet>.terms` on the data table slots now has the backend's keys where master's were camelCased, which is the fix reaching plugins.

### 3. Small things, held

Status: parked, Brian's call, none drafted
Rests on: `git show e5407d9fd3`; the fixtures in src/__mocks__/catalogSearch.ts and src/catalog/__tests__/utils.test.ts at e5407d9fd3

- The test's two keys are both hyphenated slugs; none is the mixed-case org shape (`HarvardX`, `MITx`), which entry 2 shows is altered too and is the common shape of a real org. Decided (Brian, 2026-12-01): the test is fine as it is, with no real need to make it more robust; not asked, and not raised again.
- `terms: facet.terms` is unconditional where the `labels` line beside it is conditional, so a facet the backend sends without `terms` gets an own `terms: undefined`; `Aggregations` types `terms` as required and the one reader does `aggValue.terms || {}`.
- Backports: `release/ulmo` and `release/verawood` carry the bug in a different file on `@edx/frontend-platform` (#175's entry 12, 2026-11-17, not re-checked). Not this PR's to do; whether anyone is asked is Brian's.

