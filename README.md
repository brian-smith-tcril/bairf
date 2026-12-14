# frontend-app-catalog-178

Working docs for this review. Nothing here is linked from a project repo.

## Rerunning the README example compile check

A scripted check, not a manual test: nobody pasted the examples into a running site. `readme-check/extract-examples.mjs` turns each ```` ```diff ```` block of a slot README into a module (` ` and `+` lines kept, `-` lines dropped; its header comment lists the five edits it makes to the example text), and the repo's own `npm run build` (`tsc --project tsconfig.build.json`, which covers `src`) type-checks them. From the code worktree, after `nvm use` and `npm ci`:

```
D=src/slots/CourseCatalogDataTableSlots/CatalogDataTableCardViewSlot
node <this worktree>/readme-check/extract-examples.mjs "$PWD/src/readme-check" \
  homePathwayCard="$PWD/src/slots/HomePathwayCardSlot/README.md" \
  dataTablePathwayCard="$PWD/$D/CatalogDataTablePathwayCardSlot/README.md" \
  homeCourseCard="$PWD/src/slots/HomeCourseCardSlot/README.md" \
  homeCoursesList="$PWD/src/slots/HomeCoursesListSlot/README.md" \
  cardView="$PWD/$D/README.md" \
  cardViewDeprecated="$PWD/$D/README.courseCatalogDataTableCardView.v1.md" \
  dataTableCourseCard="$PWD/$D/CatalogDataTableCourseCardSlot/README.md"
npm run build        # errors name src/readme-check/<name>.<block number>.tsx
```

Afterwards delete each generated file by its full path (the script prints them), `rmdir src/readme-check`, `npm run clean`, and check `git status --short` is empty. `bin/review sync` would also drop them.
