# Two side findings on learning's master after the frontend-base conversion

Checked 2026-12-02. The conversion is openedx/frontend-app-learning#2267 (`ea02141`, merged 2026-12-01).

## No Renovate bump for Paragon 23.24.0

- `renovate.json` does not ignore Open edX packages. It extends `config:base` and has one package rule: automerge minor and patch for `@edx` and `@openedx`. Renovate's last Paragon bump was openedx/frontend-app-learning#2209 (to 23.23.1, 2026-10-21).
- #2267 changed the declaration. Before: `dependencies`, `"@openedx/paragon": "^23.4.5"`. After: `devDependencies` and `peerDependencies`, both `"^23 || 0.0.0-dev"`.
- Renovate's `lib/modules/manager/npm/range.ts` `getRangeStrategy`, when no `rangeStrategy` is configured: `peerDependencies` returns `widen`; a range that `parseRange` splits into more than one part returns `widen`; only otherwise `update-lockfile`.
- `widen` proposes a change only when the new version is outside the range. 23.24.0 satisfies `^23`.
- Inferred, not observed: that the hosted app takes the `widen` branch for the `devDependencies` entry (depends on `parseRange('^23 || 0.0.0-dev').length > 1`), and that `config:base` sets no `rangeStrategy`. The Dependency Dashboard (openedx/frontend-app-learning#615) was last updated 2026-04-13, so it does not show today's state.
- `@openedx/frontend-base` is declared the same way (`^2.0.0-alpha.20 || 0.0.0-dev`).

### Prior art (Brian's, April 2026)

- openedx/paragon#4224 (merged 2026-04-14): dropped `:preserveSemverRanges`, which set `rangeStrategy: "replace"` and skipped in-range updates.
- openedx/frontend-base#233 (merged 2026-04-21): same `widen` mechanism for `peerDependencies`. Split rules by update type; Renovate rejected the config: "packageRules cannot combine both matchUpdateTypes and rangeStrategy".
- openedx/frontend-base#235 (merged 2026-04-21): the fix that stuck, still in frontend-base's `renovate.json`: `{ "matchDepTypes": ["peerDependencies"], "rangeStrategy": "update-lockfile" }`. Stated cost: a major peer update is proposed as replace (`^10` to `^11`), not widen.
- Evidence it worked: openedx/frontend-base#236, opened the same day, a Paragon bump touching only `package-lock.json`.
- Learning's `renovate.json` has no such rule. Code search for `rangeStrategy` across the openedx org returns only frontend-base's `renovate.json`.
- Not proven for today's shape: the `|| 0.0.0-dev` range and the duplicate `devDependencies` entry arrived in frontend-base on 2026-09-02 (`6c8ac148`), and frontend-base has had no Renovate PR of any kind since 2026-04-21 (#239). Its lock is at Paragon 23.23.0. Why Renovate went quiet there was not looked into.

### Outcome (2026-12-02)

- openedx/frontend-app-learning#2282 added the frontend-base rule to learning's `renovate.json` (merged as `d78c0029`).
- Renovate then opened openedx/frontend-app-learning#2284, Paragon to 23.24.0 (merged as `ed620369`). So the `peerDependencies` rule alone is enough with the `^23 || 0.0.0-dev` range and the duplicate `devDependencies` entry.

## Required `coverage` check never reports

Resolved 2026-12-02: Brian removed `coverage` from master's required checks.


- Master's branch protection requires 7 contexts: `openedx/cla`, `commitlint / commitlint`, `version-check / version-check`, `coverage`, `codecov/project`, `codecov/patch`, `tests`. `coverage` and `tests` are bound to the GitHub Actions app.
- Before #2267, `.github/workflows/validate.yml` had two jobs, `tests` and `coverage` (the second downloaded the coverage artifact and ran `codecov/codecov-action`).
- #2267 replaced it with `.github/workflows/ci.yml`, one job `tests`, with the Codecov upload as its last step. No job is named `coverage`.
- openedx/frontend-app-learning#2281 reports `tests`, `commitlint / commitlint`, `version-check / version-check`, `codecov/patch`, `codecov/project`, `openedx/cla`, all success. Merge state `BLOCKED`. Its review decision is also `REVIEW_REQUIRED`.
- The five Renovate PRs opened 2026-12-02 (#2277 to #2281) are all `BLOCKED`.
