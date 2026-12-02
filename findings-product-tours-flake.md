# `ProductTours.test.jsx` fails locally under CPU load

Checked 2026-12-02 on openedx/frontend-app-learning master `ed620369`, in a fresh fork clone, Node 24.22.3, 8 cores. Probes were a temporary test file beside `src/product-tours/ProductTours.test.jsx`, deleted afterwards.

## What fails

- Full `npm run test`, twice: 3 then 4 failures, all in this file. "completes the existing-user tour" with `Unable to find role="button" and name "Okay"` both times; the multi-step tests ("completes the new-user tour through its anchored steps", "anchors to the shell's course bar", "completes the courseware tour") with `Exceeded timeout of 5000 ms`. The file took 40 to 48 s in those runs; load average 13.
- The file alone, machine otherwise idle: about 15 s, passed 1 of 2 runs.
- The file alone with 8 `node -e 'for(;;){}'` processes running: "completes the existing-user tour" failed 2 of 2 runs, same message; the two longest tests took 4.2 s and 3.5 s of their 5 s limit.
- CI: 47 of 47 completed `Node CI` runs green since the conversion; the file takes 9.9 s in the latest master run (whole suite 65 s).

## Mechanism, "Okay" button

The test (line 210) is `await user.click(await screen.findByRole('button', { name: 'Okay' }))` straight after `fetchAndRender()`. The button is in Paragon's `Checkpoint`, which reaches the accessibility tree only at the end of a chain: tour data query resolves, `setTourData` dispatch, `ProductTours` effect enables the tour, Paragon `ProductTour` prunes checkpoints and sets the current one over two effect passes, `Checkpoint` mounts with `visibility: hidden`, its effect creates the popper and sets it visible.

`findByRole` is `waitFor` around `getByRole`, 1000 ms, re-run on a 50 ms interval and on every DOM mutation, on the same thread the chain runs on.

Measured on the course home page the test renders (146 elements, 11 buttons), time for one query:

| Query | Idle | 8 busy loops |
| --- | --- | --- |
| `queryByRole('button', { name: 'Okay' })` | 46 to 89 ms | 176 to 667 ms |
| `queryByRole('dialog')` | 2 to 3 ms | 7 to 25 ms |
| `queryByText('Okay')` | 1 to 2 ms | 4 to 12 ms |

Measured time until the checkpoint is visible, from the start of the wait, 4 runs each:

| Polling with | Idle | 8 busy loops |
| --- | --- | --- |
| `getByRole('dialog')` | 82 to 88 ms, found 4 of 4 | 476 to 673 ms, found 4 of 4 |
| `getByRole('button', { name: 'Okay' })` | 419 to 612 ms, found 4 of 4 | 1586 to 3047 ms, timed out 4 of 4 |

So the name-filtered poll starves the chain it is waiting for: the same checkpoint takes about five times longer to appear when the test polls for the button by name, idle or loaded. Under contention that crosses 1000 ms. In the timed-out runs the checkpoint was still `absent` or `hidden` when the wait ended and became visible afterwards; it was never present and missed.

Not measured: why a name-filtered role query costs about 60 ms on an 11-button page.

## Mechanism, 5000 ms timeouts

Less direct. The three tests are the longest in the file (1.7 s, 1.7 s, 0.8 s alone and idle), each a sequence of name-filtered role queries and `user.click` calls. With 8 busy loops they took up to 4.2 s; in the full local run, with seven Jest workers and coverage on top of other load, they pass 5 s. Which calls inside them dominate was not measured.

## Not the app

Nothing here says the tour is slow in the product: with a cheap poll the checkpoint is visible about 85 ms after the page renders in jsdom.
