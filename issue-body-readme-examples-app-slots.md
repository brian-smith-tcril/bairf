> [!NOTE]
> This issue was written by Claude (Claude Code) and reviewed before posting.

**Goal:** a site config written from a slot README example keeps the header links and the help button that `catalogApp` registers.

**Why:** `catalogApp` has slot operations of its own. `src/app.ts` sets its `slots` from `src/slots.tsx`, which is the catalog header's list: four header links and the help button.

https://github.com/openedx/frontend-app-catalog/blob/cf1158c17f6a8636450b58b95c0a42e309950785/src/widgets/CatalogHeader/app.tsx#L16-L61

Every slot README example adds its operation as a `slots` key after spreading `catalogApp`:

https://github.com/openedx/frontend-app-catalog/blob/cf1158c17f6a8636450b58b95c0a42e309950785/src/slots/HomePathwayCardSlot/README.md?plain=1#L56-L68

A `slots` key after the spread replaces the app's array, and frontend-base collects operations from the `slots` of each entry in `apps`:

https://github.com/openedx/frontend-base/blob/87e9e4c5f5ec86bf6516be5da4353d3cd3b6d5a9/runtime/slots/utils.ts#L5-L26

So a site built from an example has the example's operation and none of the app's five. This is not new: the examples have had this form since #137, which also added `src/slots.tsx`.

Follow-up from the review of #178.

<details>
<summary> Claude Plan </summary>

**Change the README examples so the app's own slot operations stay registered.** Everything below is at cf1158c unless it names another repo.

- 84 example blocks in 31 README files under `src/slots` contain `...catalogApp,`, and in all 84 the next line is `slots: [`. The other four README files under `src/slots` have no such block: `src/slots/README.md` and the `README.md` directly in `CourseCatalogDataTableSlots/`, `CourseAboutIntroVideoSlots/` and `HomePromoVideoSlots/`.
- The five operations a site loses, by widget id: `org.openedx.frontend.widget.catalog.headerLinkCourses.v1`, `headerLinkPrograms.v1`, `headerLinkDiscover.v1` and `headerLinkExploreCourses.v1` on `org.openedx.frontend.slot.header.primaryLinks.v1`, and `org.openedx.frontend.widget.header.help.v1` from `helpButtonSlotOperation`.
- The repo's own `site.config.dev.tsx` spreads `catalogApp` and adds only `config`, so the dev site keeps all five.
- What `getSlotOperations` from `@openedx/frontend-base` 2.0.0-alpha.15 returns for `org.openedx.frontend.slot.header.primaryLinks.v1`, for a catalog entry in each form:

  | The `apps` entry | Header link operations | The example's operation |
  |---|---|---|
  | `{ ...catalogApp }`, as in `site.config.dev.tsx` | 4 | not added |
  | `{ ...catalogApp, slots: [example] }`, as in the READMEs | 0 | registered |
  | `{ ...catalogApp, slots: [...(catalogApp.slots ?? []), example] }` | 4 | registered |
  | `catalogApp`, plus a second entry `{ appId: 'org.example.app.myPlugin', slots: [example] }` | 4 | registered |

- Two forms keep the app's operations, the last two rows. Which one the READMEs use is not chosen here.
  - Keeping the app's array inside the example's is one changed line per block.
  - A separate entry in `apps` is what the openedx/frontend-app-learning slot READMEs show, with `learningApp` left as it is and the example's operations under `appId: 'org.example.app.myPlugin'`:

    https://github.com/openedx/frontend-app-learning/blob/2d2058fca1a02bdd594c92c54dd83c689782c570/src/slots/AuxiliarySidebarSlot/README.md?plain=1#L36-L47

- frontend-base has no docs page on where a site's own slot operations go. Its migration how-to describes an app's `slots.tsx` this way ([Migrate a frontend app](https://github.com/openedx/frontend-base/blob/87e9e4c5f5ec86bf6516be5da4353d3cd3b6d5a9/docs/how_tos/migrate-frontend-app.md?plain=1#L839)):

  > `slots.tsx`: what slots the app _uses_; this is distinct from the slots the app _offers_, which are defined in the `slots` directory

- Each example has a screenshot beside it. Whether a screenshot changes depends on how it was captured, which was not checked per README.
- #135 is a different defect in one legacy example (props that never reached the plugin) and is not covered here.

</details>
