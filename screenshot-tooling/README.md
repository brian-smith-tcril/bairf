# Scripted renders for the #2232 review

Scripted, not done by hand: `cdp.mjs` (copied from the `task/card-view-font-size` effort) drives a headless Chrome over the DevTools protocol, loads a harness page, evaluates `harness.js` until two readings agree, prints each card's box, colors and text sizes as JSON and saves a screenshot of the harness at device pixel ratio 2.

- Browser: `flatpak run com.google.Chrome --headless=new --remote-debugging-port=9222 --user-data-dir=<a scratch directory> --no-first-run --hide-scrollbars --host-resolver-rules="MAP *.local.openedx.io 127.0.0.1, MAP local.openedx.io 127.0.0.1" about:blank`.
- App: `npm run dev` (port 2000) in the code worktree.
- No backend and no sign-in: the page is a throwaway route with no loader, `http://apps.local.openedx.io:2000/achievements-harness` (at the site root, not under `/learning`). `harness/AchievementsHarness.tsx` and `harness/variants.tsx` go to `src/pathways/pathways-achievements/harness/` in the code worktree, and `harness/site-config.diff` adds the route to `site.config.dev.tsx`. All three are uncommitted there; a `bin/review sync` drops the `site.config.dev.tsx` edit.
- The harness renders three cards per variant in a `CardGrid` of three columns, in a 1233px wide box, which makes each card 379px wide: the width at which the Figma frame's text sizes match Paragon's (estimated from the screenshot, not read from Figma). The first two cards are the Figma frame's; the third has the fixture's long title.
- One render: `node cdp.mjs 9222 http://apps.local.openedx.io:2000/achievements-harness harness.js shots/<round>.png > shots/<round>.json` (`shots/` is not committed).
- `sheet.sh <round> <out.png> <variant>...` crops the first two cards of each named variant and stacks them under the Figma frame (`images/figma-certificate-cards.png`, Brian's screenshot), scaled so its cards are as wide as the rendered ones. `images/2232-certificate-card-variants.png` is `sheet.sh round4 ... pr slots slots-utilities slots-closer container`.
- The page logs one React warning that is not the harness's: an `idAliases` prop reaching a DOM `a` under `RegisterButton`.
