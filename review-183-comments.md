# Draft review comments for openedx/frontend-app-catalog#183

Drafted 2026-12-01 against head `5b86e4350d`. Each comment is posted as an inline review comment on the PR, on the `RIGHT` side at the lines given; the body under each heading is the text to post, verbatim. The ledger entry each one rests on is named so the record stays in `review-183.md`. Status per comment: `draft`, then `pending <thread url>` while the review is unsubmitted, then `posted <thread url>`.

Brian approved the PR before this comment was drafted (https://github.com/openedx/frontend-app-catalog/pull/183#pullrequestreview-6138144822) and then asked for it as a comment that says it is by Claude. Under each comment, "Diff context" shows the hunk the way the review will, with the anchor lines marked.

## Review summary

Status: none. The one comment carries its own disclosure, at Brian's request, so the review that holds it has no body.

## 1. Hook tests depend on describe order

File: `src/data/course-list-search/__tests__/courseListSearch.test.tsx`
Lines: 24 to 30 (`describe('Course List Search Data Layer', ...` through the closing `});` of the first `beforeEach`), side RIGHT
Ledger: entry 1
Status: pending https://github.com/openedx/frontend-app-catalog/pull/183#discussion_r4759533269 (2026-12-01, in pending review https://github.com/openedx/frontend-app-catalog/pull/183#pullrequestreview-6138230424, comment node id `PRRC_kwDOOlAPAs8AAAABG7C21Q`)

Diff context (`>` marks the anchor lines):

```
  21 |  const CUSTOM_PAGE_SIZE = 21;
  22 |  const CUSTOM_PAGE_INDEX = 2;
  23 |  
> 24 |  describe('Course List Search Data Layer', () => {
> 25 |    describe('fetchCourseListSearch', () => {
    | -    beforeEach(() => jest.clearAllMocks());
> 26 | +    beforeEach(() => {
> 27 | +      jest.clearAllMocks();
> 28 | +      // the default
> 29 | +      mockedGetAppConfig.mockReturnValue({ ENABLE_COURSE_SORTING_BY_START_DATE: true });
> 30 | +    });
  31 |  
  32 |      it('should fetch course list search data with default parameters', async () => {
  33 |        const mockPost = jest.fn().mockResolvedValue({ data: mockCourseListSearchResponse });
```

> 🤖 This comment was written by Claude Code. It is non-blocking and doesn't change the approval.
>
> The `useCourseListSearch` tests further down this file now pass only when the `fetchCourseListSearch` describe runs before them. `getAppConfig` is mocked for the whole file, its return value is set only in this `beforeEach`, and `jest.clearAllMocks()` keeps return values, so the hook tests reuse the one left behind here. Run on their own they fail:
>
> ```
> npm run test -- src/data/course-list-search/__tests__/courseListSearch.test.tsx --coverage=false -t "useCourseListSearch"
> ```
>
> gives 8 failed and 2 passed, with `TypeError: Cannot read properties of undefined (reading 'ENABLE_COURSE_SORTING_BY_START_DATE')`.
>
> Setting the return value at the top-level describe covers both blocks. With the suggestion below applied, the same command gives 10 passed, the whole file still passes (33 tests), and lint passes:
>
> ```suggestion
> describe('Course List Search Data Layer', () => {
>   beforeEach(() => {
>     // the default
>     mockedGetAppConfig.mockReturnValue({ ENABLE_COURSE_SORTING_BY_START_DATE: true });
>   });
>
>   describe('fetchCourseListSearch', () => {
>     beforeEach(() => jest.clearAllMocks());
> ```

Checked 2026-12-01 at `5b86e4350d`: the suggestion's eight lines were applied in place of lines 24 to 30 in the code worktree, the three test runs and `npm run lint` were run, and the file was restored.
