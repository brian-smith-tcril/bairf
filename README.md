# card-view-font-size

Working docs for this task. Nothing here is linked from a project repo.

## State

Rewritten as things change, not appended to. Last written 2026-12-07.

The fix for openedx/paragon#4594 is up as openedx/paragon#4603: one commit, `7c9ee938`, on `card-view-font-size` in the fork `brian-smith-tcril/paragon`, against `release-23.x` at a14ebee1. It was opened as a draft on 2026-12-07 15:29 UTC and was ready for review (not a draft) when read at about 16:00 UTC the same day; Brian marked it ready. Checks at `7c9ee938`, read once then: tests, commitlint, version-check, cla, both codecov checks and the Netlify deploy preview all pass. No review yet.

Waiting on: a review of #4603. After it lands and releases, the Paragon version is bumped in frontend-app-catalog. Brian's review of openedx/frontend-app-catalog#176 (2026-12-07) asks for that PR's app-level workaround to be dropped and points at #4594 and #4603; that thread lives in the review effort `review/frontend-app-catalog-176`, which is also where the issue was first drafted and the org sweep was done (`paragon-4594-card-view-sweep.md` there).

## Where it came from

- 2026-12-04: Brian asked for a task effort for the issue and a PR. The issue's body was already settled (`UPSTREAM.md`); its mirror here is the live one from then on.
- Brian's decisions, in order: Paragon 22 is ignored; the change is a `fix:` and the PR carries comparison screenshots; the fix is the reset on the card view, not scoping the small size to the table (chosen from two options, answered by 2026-12-07); the docs-site screenshots were good but renders from the consuming applications are "the real 'should we merge this?' question"; those renders need no backend or sign-in ("can't you just fake it?"); he drags the images into the PR himself; the checks are scripted, not "manual" ("your testing was not 'manual'").
- 2026-12-07: the issue's plan block was patched to the chosen fix; the branch was rebased onto a14ebee1 (a workflow-only bump after the checks ran at 45a4049f, so they were not rerun) and pushed; the PR was opened, then its body patched twice (the screenshots Brian uploaded, then the "Scripted browser checks" wording).

## Files

- `plan-4594.md`: the issue's plan block. `issue-body-data-table-card-view-font-size.md`: the issue body, equal to the live one on 2026-12-07.
- `decisions-4594.md` and `scripted-checks-4594.md`: embedded whole in the PR body. `pr-body-4603.md`: the PR body, equal to the live one on 2026-12-07.
- `screenshots/`: the four docs-site PNGs and each one's measurements as JSON. `screenshots/apps/`: the ten application PNGs and their JSON.
- `screenshot-tooling/`: what made them (below).

Images in the PR body: eleven of the fourteen Brian uploaded. Left out as byte-identical to their "after": `table-before`, `catalog-home-before`, `authoring-taxonomy-before`.

## Rerunning the captures

Everything was driven by `screenshot-tooling/cdp.mjs`, a dependency-free Node script that talks to a headless Chrome over the DevTools protocol, evaluates one of the expression files in the page until it reports ready and stable, prints the measurements and saves a clipped screenshot.

- Browser: `flatpak run com.google.Chrome --headless=new --remote-debugging-port=9222 --user-data-dir=/tmp/pgn-shots-profile --no-first-run --hide-scrollbars --host-resolver-rules="MAP *.local.openedx.io 127.0.0.1, MAP local.openedx.io 127.0.0.1" about:blank`. Without the resolver rules this Chrome gets "connection refused" for `apps.local.openedx.io` while `curl` and `127.0.0.1` work.
- Docs site (`measure.js`, `badge.js`): `npm run develop --workspace=www -- -p 8765` in the Paragon checkout (port 8000 is tutor's LMS). The site compiles its theme stylesheet once at start, so `npm run build-themes --workspace=www` after every change to `src/DataTable/index.scss`.
- Applications (`harness.js` for authoring, `page.js` and `run-apps.sh` for learning and catalog): each app's `npm run dev`, authoring on 2001, learning on 2000, catalog moved to 1997 so the #176 review's server on 1998 stays up. "After" is the app's installed `node_modules/@openedx/paragon/dist/core.min.css` with `font-size:var(--pgn-typography-font-size-base);` inserted at the start of the `.pgn__data-table-card-view` rule. The dev servers do not pick up a change under `node_modules`; restart them after patching or restoring the file.
- The throwaway edits each app needs are in `screenshot-tooling/<app>/`: authoring's replacement `src/index.jsx`; learning's `CardViewHarness.jsx` and the diff that exports `CourseCard` and adds the route (the page is `http://apps.local.openedx.io:2000/card-view-harness`, at the site root, not under `/learning`); catalog's diff (bundled mock response, port 1997).
- Signed out, any authoring page redirects through the LMS login to `http://apps.local.openedx.io:8080/authn/login`, which nothing serves while tutor treats the apps as external. That is why the authoring render is a harness and not the real pages.

## Left on this machine

- Four checkouts beside this worktree: `paragon` (the work branch, clean), and `frontend-app-authoring` (9e0c4fcc), `frontend-app-catalog` (f96913a) and `frontend-app-learning` (817d7a4), cloned from upstream for the renders only. The three app checkouts still carry the throwaway edits above, uncommitted; their installed Paragon stylesheets are back to stock. Nothing is pushed from them and nothing from this effort is running.
- Tutor: Brian switched catalog, learning and authoring to "run externally" for the renders on 2026-12-07. Whether it has been switched back is not known here.

## Noticed and not chased

- In the learning render a recommendations card with two owners shows its subtitle as `ExampleUcourseCelebration....`, which looks like the `listJoin` message in `CourseRecommendations.jsx` falling back to its id. Not verified; it could be an artifact of the harness.
- Nothing was tested by hand, against a backend, in a theme other than the default, or right to left. The Videos page (the same `GalleryCard`) was not rendered.
- `npm ci` in the Paragon checkout reported 18 packages whose install scripts did not run; lint, tests, the build and the docs site all ran anyway.
- Repo facts learned here that would outlive the effort are not written anywhere durable: bairf has no `openedx/repos/paragon/README.md`.
