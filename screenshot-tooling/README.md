# Scripted renders for the #878 review

Scripted, not done by hand: `shot.mjs` drives a headless Chrome over the DevTools protocol, loads the dashboard, evaluates `measure.js` in the page until two readings agree, prints the boxes as JSON and saves a viewport screenshot. Adapted from `screenshot-tooling/cdp.mjs` in the `task/card-view-font-size` effort.

- Browser: `flatpak run com.google.Chrome --headless=new --remote-debugging-port=9222 --user-data-dir=/tmp/ld-878-shots-profile --no-first-run --hide-scrollbars --host-resolver-rules="MAP *.local.openedx.io 127.0.0.1, MAP local.openedx.io 127.0.0.1" about:blank`.
- App: `npm run dev` (port 1996) in the checkout to render, one at a time. `run-set.sh <pr|master>` takes 1440, 600 and 375 pixels, top of page and stuck.
- No backend, no sign-in. `harnessInit.ts` goes to `src/data/services/lms/` and `tracked-changes-pr.diff` makes `initializeList` return it; `shot.mjs` sets a made-up, unsigned `edx-jwt-cookie-header-payload` cookie, which is all frontend-base's `authenticatedLoader` reads.
- Master (`tracked-changes-master.diff`) also gets `commonAppConfig: {}` in `site.config.dev.tsx`, for openedx/frontend-base#337, while its lock is at frontend-base alpha.15.
- The LMS's own `/api/learner_home/mock/init` answered 500 on 2026-12-07, which is why the data is hand-written.
