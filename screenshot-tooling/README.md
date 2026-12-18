# Scripted renders for the #2232 review

Scripted, not done by hand: `cdp.mjs` (copied from the `task/card-view-font-size` effort) drives a headless Chrome over the DevTools protocol, loads a harness page, evaluates `harness.js` until two readings agree, prints each card's box, colors and text sizes as JSON and saves a screenshot of the harness at device pixel ratio 2.

- Browser: `flatpak run com.google.Chrome --headless=new --remote-debugging-port=9222 --user-data-dir=<a scratch directory> --no-first-run --hide-scrollbars --host-resolver-rules="MAP *.local.openedx.io 127.0.0.1, MAP local.openedx.io 127.0.0.1" about:blank`.
- App: `npm run dev` (port 2000) in the code worktree.
- No backend and no sign-in: the page is a throwaway route with no loader, `http://apps.local.openedx.io:2000/achievements-harness` (at the site root, not under `/learning`). `harness-at-comparison/AchievementsHarness.tsx` and `harness-at-comparison/variants.tsx` go to `src/pathways/pathways-achievements/harness/` in the code worktree, and `harness-at-comparison/site-config.diff` adds the route to `site.config.dev.tsx`. All three are uncommitted there; a `bin/review sync` drops the `site.config.dev.tsx` edit.
- The harness renders three cards per variant in a `CardGrid` of three columns, in a 1233px wide box, which makes each card 379px wide. That width was a wrong guess (it assumed the Figma's name is 18px; it is 14px, Heading/H5): the Figma's card is about 300px wide. The first two cards are the Figma frame's; the third has the fixture's long title.
- One render: `node cdp.mjs 9222 http://apps.local.openedx.io:2000/achievements-harness harness.js shots/<round>.png > shots/<round>.json` (`shots/` is not committed).
- `sheet.sh <round> <out.png> <variant>...` crops the first two cards of each named variant and stacks them under the Figma frame (`images/figma-certificate-cards.png`, Brian's screenshot), scaled so its cards are as wide as the rendered ones. `images/2232-certificate-card-variants.png` is `sheet.sh round4 ... pr slots slots-utilities slots-closer container`.
- The page logs one React warning that is not the harness's: an `idAliases` prop reaching a DOM `a` under `RegisterButton`.
- `harness-at-comparison/` is the source of `images/2232-certificate-card-variants.png`, saved 2026-12-17 byte for byte from the code worktree and not edited after. The working copy in the code worktree moves on from it (Brian's walk through `SlotsUtilitiesCard`); later states are saved beside it under their own names.

## The empty state (2026-12-18)

- `EmptyStateHarness.tsx` goes beside `AchievementsHarness.tsx` in the code worktree's `src/pathways/pathways-achievements/harness/`; `site-config-with-empty-harness.diff` is the `site.config.dev.tsx` edit with both routes. The page is `http://apps.local.openedx.io:2000/achievements-empty-harness`, 1152px wide so the box is the Figma frame's 1104px.
- `empty.js` is its measuring script: `node cdp.mjs 9222 http://apps.local.openedx.io:2000/achievements-empty-harness empty.js shots/<round>.png > shots/<round>.json`.
- `images/2232-empty-state-variants.png` is `shots/empty2.png` cut per section and stacked under Brian's Figma frame (`images/figma-no-achievements.png`), both at device pixel ratio 2 with no scaling. `images/2232-empty-state-paragon-icons.png` is the page's `icons` row.
- `images/2232-empty-state-icon-candidates.png`: the Figma's icon, then ten icons fetched from api.iconify.design on 2026-12-18 and drawn in `#004d76` (carbon `certificate`, fluent `certificate-24-filled` and `-regular`, ic `twotone-card-membership`, material-symbols `license`, mdi `certificate-outline` and `certificate`, solar `diploma-bold-duotone` and `diploma-verified-bold-duotone`, tabler `certificate`). Phosphor's `certificate` duotone was compared separately and is not in the image.

