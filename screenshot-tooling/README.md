# Scripted render for the #176 review

Scripted, not done by hand: `shot-clip.mjs` drives a headless Chrome over the DevTools protocol, loads the catalog home page signed out, evaluates `measure-cards.js` until two readings agree, prints each card's boxes as JSON and saves a screenshot clipped to the cards. Adapted from `screenshot-tooling/shot.mjs` in the `review/frontend-app-learner-dashboard-878` effort.

- Browser: `flatpak run com.google.Chrome --headless=new --remote-debugging-port=9222 --user-data-dir=<scratch profile> --no-first-run --hide-scrollbars --host-resolver-rules="MAP *.local.openedx.io 127.0.0.1, MAP local.openedx.io 127.0.0.1" about:blank`.
- App: the PR head exported with `git archive <sha> | tar -x` into a scratch directory, so the code worktree is not touched; `demo-mock.patch` (the PR body's demo patch) applied; a real copy of the code worktree's `node_modules` (a symlink fails: ts-loader then takes `rootDir` from the link's target); `nvm use`, `npm run dev` (port 1998).
- Run: `node shot-clip.mjs 9222 http://apps.local.openedx.io:1998/catalog/ measure-cards.js <width> 1200 <out prefix>`.
- 2026-12-08, for entry 14: the line `imageUrl: '/pathway-data-science.jpg',` removed from `src/__mocks__/catalogSearch.ts` in the scratch copy, so one pathway has no image path. Outputs are in `images/no-image-path-*`.
