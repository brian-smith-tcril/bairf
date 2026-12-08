# Draft review comments for openedx/frontend-app-catalog#176

Drafted 2026-12-08 against head `f207d41dab`. Brian's comments on this PR have been his own, written on GitHub; this file holds the ones he asked Claude to draft. The body under each heading is the text to post, verbatim; Brian pastes it himself. The ledger entry each one rests on is named so the record stays in `review-176.md`. Status per comment: `draft`, then `pending <thread url>` while the review is unsubmitted, then `posted <thread url>`.

## Review summary

Status: none drafted here. Brian wrote the submitted review's body himself (it is quoted in `review-176.md`'s State). The disclosure is on the comment itself, in his words, and the body calls it "something Claude flagged in the tests".

## 1. The no-badge assertion cannot fail

File: `src/generic/pathway-card/PathwayCard.test.tsx`
Lines: 74 (the `expect` of `does not render a badge when no category label is provided`), side RIGHT
Ledger: entry 2
Status: posted https://github.com/openedx/frontend-app-catalog/pull/176#discussion_r4838341835 (submitted 2026-12-08 09:35 UTC in review https://github.com/openedx/frontend-app-catalog/pull/176#pullrequestreview-6237286146; pasted by Brian at 09:08 UTC into that review while it was pending, at f207d41dab, on line 74, with his own first line above the body: "Claude flagged this one (comment below written by Claude)"; the rest is the draft verbatim). Taken by rpenido on both lines in 4ea5566966; thread resolved by Brian on 2026-12-08, before the merge

Diff context (`>` marks the anchor line):

```
  71 | +  it('does not render a badge when no category label is provided', () => {
  72 | +    render(<PathwayCard {...props} />);
  73 | +
> 74 | +    expect(screen.queryByText('Bootcamp')).not.toBeInTheDocument();
  75 | +  });
  76 | +
  77 | +  it('uses the singular course label and links to the pathway', () => {
```

> This passes whether or not a badge renders: `props` has no `categoryLabel`, so the text "Bootcamp" isn't in this render either way. Checking for the badge element makes it match the test name:
>
> ```suggestion
>     expect(screen.getByTestId('pathway-card').querySelector('.badge')).not.toBeInTheDocument();
> ```
>
> The same assertion at the end of `renders skeletons while loading` (line 97) has the same problem.

Checked by script on 2026-12-08, in a scratch copy of `f207d41dab` (`npm run test -- src/generic/pathway-card --coverage=false`):

- The head's tests with `{categoryBadgeLabel && (` in `src/generic/pathway-card/index.tsx` changed to `{true && (`: 7 of 7 pass.
- The suggested assertion on lines 74 and 97, same change to the component: 2 fail (`does not render a badge when no category label is provided`, `renders skeletons while loading`), 5 pass.
- The suggested assertion on lines 74 and 97, the head's component: 7 of 7 pass.
- `npm run lint` with the suggested assertion in place: exit 0, the one warning it already had.

Left out of the body, Brian's to add or not: `PathwayCard` renders its badge whenever it has a label, loading or not, while `CourseCard` hides its badge while loading (entry 13); the line-97 assertion reads as if the pathway badge were hidden too.
