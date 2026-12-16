# paragon-24-options

Working docs for this sidequest. Nothing here is linked from a project repo.

Opened 2026-12-16. Brian wants to think through the options for openedx/paragon#4591 (move off react-bootstrap and Bootstrap 4): which component base (openedx/paragon#4589), and whether to use a CSS framework at all.

## Constraint from Brian

2026-12-16: making consumers migrate off Bootstrap is fine, with or without backwards-compatible utility classes, as long as the migration path is documented.

## State

Nothing is decided. `options.html` is the write-up with pros, cons and a recommendation. It leans towards owning the CSS and using React Aria, with Tailwind v4 as the real alternative. The recommendation is Claude's, not a decision.

Open, for Brian:

1. Is reducing app SCSS a goal of v24? A yes is the case for piloting Tailwind.
2. Keep the Bootstrap-style utility names, or rename them?
3. Will `frontend-base` take a `utilities` cascade layer between `site` and `brand`?
4. Is React Aria's stricter tooltip trigger acceptable? Prototype `OverlayTrigger` and `Dropdown` first.

## Files

- `options.html`: the write-up. Opens directly in a browser.
- `findings.md`: what was measured, at which versions, and what was not checked.
- `scripts/`: what produced the numbers.
