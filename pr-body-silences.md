## Summary

`src/setupTest.js` silences the `defaultProps` warnings of the Paragon components this app renders, under https://github.com/openedx/paragon/issues/3043. Paragon 23.24.0, locked on master since #2284, removed `defaultProps` from five of them. This drops those five names from the pattern, so the suite fails again if one of them starts warning. **Test-setup change only.**

## What changed

- Removed `CollapsibleBody`, `CollapsibleTrigger`, `CollapsibleVisible`, `FormControlDecorator` and `StatefulButton` from the openedx/paragon#3043 pattern. The other 24 names on that line stay.

## Testing

Run on master at `ed620369` (Paragon 23.24.0, react-bootstrap 1.6.8), Node 24.22.3. Master has since moved to `9b69394f`; its lock resolves the same Paragon and react-bootstrap versions.

- In the installed Paragon `dist/`, the five components have no `defaultProps` (`Collapsible*`: https://github.com/openedx/paragon/pull/4145, `StatefulButton`: https://github.com/openedx/paragon/pull/4138). The other 24 names are still plain function components with `defaultProps`.
- One full `npm run test` before the change, with a temporary log line in `silenceMessage`: on this pattern exactly the 24 remaining names fired and none of the five. Every other pattern in the list fired too.
- One full `npm run test` with the five removed: 0 "Support for defaultProps" lines and 0 "Expected test not to call console." failures.
- Both local runs had failures in `src/product-tours/ProductTours.test.jsx` (2 to 4 tests, timeouts on a loaded machine), with and without this change. #2287 is about those.
- `npm run lint` reports 0 errors.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
