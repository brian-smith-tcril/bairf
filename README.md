# paragon-24-options

Working docs for this sidequest. Nothing here is linked from a project repo.

Opened 2026-12-16. Brian wants to think through the options for openedx/paragon#4591 (move off react-bootstrap and Bootstrap 4): which component base (openedx/paragon#4589), and whether to use a CSS framework at all.

## What Brian has said (2026-12-16)

- **Migration:** making consumers migrate off Bootstrap is fine, with or without backwards-compatible utility classes, as long as the migration path is documented.
- **Too much custom CSS in apps:** apps use "*way too much* custom css imo (to the point of feeling like we don't even *have* a design system)". Custom CSS in apps and a hard life for theme authors feel tightly coupled to Brian, who is "not sure how true that is".
- **Components:** agrees we should make components so apps use those and don't make custom things.
- **Tailwind:** "not 100% on it but want to make sure we weigh that". Apps would need access to it so that plugin authors have it. Paragon components should ideally still be the easiest way for plugin authors too. Using it to make Paragon components might also be beneficial.
- **Theming hooks:** class names get added to components in apps because a name is needed to put custom styles on. That creates "an unintentional api for theme authors". Targeting elements still makes sense, but it "should be an intentional theming api decision for an app not a side-effect of needing to adjust a style".
- **DataTable:** gets its own repo, published and imported by the apps that use it, versioned separately, so its breaking changes are not breaking Paragon changes.
- **Which utilities to keep:** needs a dive before deciding.

## State

Nothing is decided. `options.html` is the write-up; its recommendations are Claude's leans:

- Paragon ships plain CSS on tokens, not built on Bootstrap 5 or 6. Whether it is written by hand or with Tailwind is open; Brian pointed out that leaning "no framework" here contradicted offering Tailwind to apps.
- Tailwind: available to apps and plugins through a Paragon preset and the `frontend-base` site build, prefixed `tw:`, beside the existing utilities. Depends on an untested prototype.
- Component base: React Aria, less certain.
- Theming hooks: separate from styling names, and run like plugin slots (named, documented, versioned). Values go through application tokens (Paragon ADR 0021). The form of a hook is open. An earlier lean promised stable class names everywhere, which would have repeated the accident and contradicts ADR 0019.

How the Tailwind lean moved: first "the real alternative", then weaker after the theme findings, then "no" after the review threads, then back to the lean above once Brian raised plugin authors. The "no" had only considered app developers.

## Next, not started

1. Prototype the site-level Tailwind scan: one plugin from npm, one written in the site config.
2. Work out what a theming hook looks like, for apps and for Paragon.
3. Dive into which utilities v24 keeps.
4. Sort the custom CSS in a few apps into the four causes in `findings.md`.
5. Prototype `OverlayTrigger` and `Dropdown` on React Aria.

## Files

- `options.html`: the write-up. Opens directly in a browser.
- `findings.md`: what was measured, at which versions, and what was not checked.
- `scripts/`: what produced the numbers.
