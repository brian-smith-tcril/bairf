## Summary

Since #2231, `src/setupTest.js` silences the `defaultProps` warnings of `Nav`, `NavItem`, `NavLink`, `Navbar`, `NavbarCollapse` and `NavbarToggle` in a pattern of their own, under a comment that calls them "the react-bootstrap navigation components Paragon re-exports". The warnings come from Paragon's own wrapper components, the same case as the other names silenced under https://github.com/openedx/paragon/issues/3043. This moves the six names into that pattern, in alphabetical order, and removes the separate pattern and its comment. **Test-setup change only; the same 30 names are silenced before and after.**

Follow-up to https://github.com/openedx/frontend-app-learning/pull/2231#discussion_r4952456423.

## What changed

- `Nav`, `Navbar`, `NavbarCollapse`, `NavbarToggle`, `NavItem` and `NavLink` join the openedx/paragon#3043 pattern, between `ModalPopup` and `PopoverContent`.
- The pattern that held only those six, and the comment above it, are removed.

## Testing

Run on master at `9d08ebf5` (Paragon 23.24.0, react-bootstrap 1.6.8, React 18.3.1), Node 24.22.3.

- In the installed Paragon, `dist/Nav/index.js` and `dist/Navbar/index.js` define the six as plain functions and set `defaultProps` on each. The react-bootstrap components they wrap are `forwardRef` components, and the React 18.3.1 development build raises this warning for function and memo components only (`validateFunctionComponentInDev`, `updateMemoComponent`).
- The names in the two old patterns and the names in the new one are the same set of 30.
- `npm run test -- src/pathways/pathway-tabs/PathwayTabsNavigation.test.tsx`, the suite that renders the six: 6 of 6 pass.
- `npm run test`: 202 suites, 1999 tests pass, with 0 "Support for defaultProps" lines and 0 "Expected test not to call console" failures in the output.
- `npm run lint` reports 0 errors.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
