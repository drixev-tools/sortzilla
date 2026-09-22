# Sortzilla: Algorithms — Present & Implementation Plan

Companion to [`ARCHITECTURE.md`](./ARCHITECTURE.md). That doc covers *how*
an algorithm plugs into the shared pipeline; this one covers *which*
algorithms exist today, their complexity/stability trade-offs, and tracks
the plan to add the remaining common algorithms — one at a time, each in
its own commit, following the exact pattern already used by the seven
below.

## Currently implemented (7)

All seven live under `src/sorts/`, are exported as functions from
`index.ts` (`bubbleSort`, `selectionSort`, `insertionSort`, `mergeSort`,
`quickSort`, `heapSort`, `countingSort`), and follow the shared
`validateArray → algorithm → OrderBy → Object.assign` pipeline.

| Algorithm | Best | Average | Worst | Space | Stable? | Notes |
|---|---|---|---|---|---|---|
| **BubbleSort** | O(n) | O(n²) | O(n²) | O(1) | Yes | Early-exit via `swapped` flag — a single pass with no swaps stops the loop, so already-sorted input is O(n). |
| **SelectionSort** | O(n²) | O(n²) | O(n²) | O(1) | No | Always does the full n² comparisons regardless of input order; fewest swaps of any O(n²) sort (at most n-1). |
| **InsertionSort** | O(n) | O(n²) | O(n²) | O(1) | Yes | Best on nearly-sorted or small arrays; shift-and-insert. |
| **MergeSort** | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes | Only algorithm here with guaranteed O(n log n) in every case; trades that for O(n) extra allocation (new arrays via `slice`/`concat`). |
| **QuickSort** | O(n log n) | O(n log n) | O(n²) | O(log n) | No | Randomized pivot by default guards the classic worst case on sorted/reverse-sorted input; `ipivot` lets the caller fix the *initial* pivot. |
| **HeapSort** | O(n log n) | O(n log n) | O(n log n) | O(1) | No | In-place, guaranteed O(n log n), but no early-exit benefit and typically slower in practice than QuickSort due to poor cache locality. |
| **CountingSort** | O(n+k) | O(n+k) | O(n+k) | O(n+k) | Yes | `k` = value range, capped at `MAX_RANGE = 1,000,000`. Supports integers and strings (bucketed by first char, then a stabilization pass for multi-character correctness). Only non-comparison sort in the library. |

**Coverage today**: the classic O(n²) comparison sorts (bubble/selection/
insertion), the two standard "divide and conquer" O(n log n) sorts (merge/
quick), one in-place O(n log n) sort (heap), and one linear-time
non-comparison sort for bounded integer/string ranges (counting).

## Implementation plan (10 candidates)

Each row is added **individually** — its own `src/sorts/<Name>.ts`, its own
wrapper export in `index.ts`, its own test file, its own README update, and
its own local commit — so progress is visible one commit at a time instead
of a single large batch.

**Workflow per algorithm** (mirrors the project's own agents in
`.claude/agents/`):
1. `developer` implements `ISortAlgorithm<T>` in `src/sorts/<Name>.ts`
   following the shared pipeline (`validateArray` → algorithm →
   `OrderBy` → `Object.assign`), exports a wrapper function from
   `index.ts`, and updates the "Supported Algorithms" list in
   `README.md`/`README.npm.md`.
2. `tester` adds `__test__/<Name>.test.ts` and covers the new function in
   `__test__/index.test.ts`.
3. `committer` creates one local commit for the algorithm (implementation +
   tests + README).
4. This table's **Status** column is updated: `PENDING` → `PROGRESS` →
   `DONE`.

| # | Algorithm | Priority | Complexity (avg) | Status | Commit |
|---|---|---|---|---|---|
| 1 | Radix Sort | High | O(d·(n+k)) | PENDING | — |
| 2 | Shell Sort | High | O(n log²n) | PENDING | — |
| 3 | Bucket Sort | High | O(n+k) | PENDING | — |
| 4 | Cocktail Shaker Sort | Medium | O(n²) | PENDING | — |
| 5 | Comb Sort | Medium | O(n²) worst, ~O(n log n) practical | PENDING | — |
| 6 | Tim Sort | Medium | O(n log n) | PENDING | — |
| 7 | Gnome Sort | Low | O(n²) | PENDING | — |
| 8 | Cycle Sort | Low | O(n²) | PENDING | — |
| 9 | Bitonic Sort | Low | O(n log²n) | PENDING | — |
| 10 | Tree Sort | Low | O(n log n) avg, O(n²) worst | PENDING | — |

Rationale for each candidate (why it's worth adding, and its trade-offs)
is kept below, unchanged from the original review.

### High priority

- **Radix Sort** — non-comparison sort for integers/fixed-width strings,
  sorting digit-by-digit (usually via counting sort as the subroutine).
  Complements `CountingSort` well: same family, but scales to much larger
  value ranges than `MAX_RANGE` would allow for counting sort alone, since
  it buckets by digit rather than by full value.
- **Shell Sort** — generalizes insertion sort with a shrinking gap sequence
  (e.g. Sedgewick's), O(1) space, in-place. Easy to implement (small
  variation on the existing `InsertionSort`) and meaningfully faster than
  plain insertion sort on medium-sized arrays without merge/quick's extra
  space or recursion.
- **Bucket Sort** — O(n+k) average when input is uniformly distributed
  (e.g. floats in `[0, 1)`), distributes into buckets then sorts each
  (typically with insertion sort). Fills a real gap: `CountingSort` only
  supports integers/strings, so there's currently no library option
  optimized for uniformly-distributed floating-point data.

### Medium priority

- **Cocktail Shaker Sort** (bidirectional bubble sort) — alternates
  forward/backward passes; same O(n²)/O(n) profile as `BubbleSort` but
  clears both "turtles" and "rabbits" faster in practice. Nearly a
  drop-in variant of the existing `BubbleSort` implementation.
- **Comb Sort** — bubble sort with a shrinking gap (shrink factor ~1.3),
  O(n²) worst case but close to O(n log n) in practice, O(1) space. Fixes
  bubble sort's "turtle" problem (small values near the end move one step
  at a time) without merge/heap's extra space.
- **Tim Sort** — the hybrid merge+insertion sort used by Python/
  `Array.prototype.sort` in most engines. O(n log n) worst case, O(n) best
  case (detects already-sorted runs), stable. More implementation effort
  than the others in this list, but would be the strongest all-around
  general-purpose default if the library ever wants to recommend one
  algorithm over the others.

### Low priority / niche

- **Gnome Sort** — conceptually simple (like insertion sort via a single
  moving index), O(n²), no real performance advantage over what's already
  implemented; mainly educational value.
- **Cycle Sort** — minimizes the number of writes (O(n) writes), useful
  specifically when writes are expensive (e.g. flash memory); O(n²)
  comparisons otherwise. Niche use case, not a general-purpose win.
- **Bitonic Sort** — a parallel/sorting-network algorithm, O(n log²n)
  regardless of input, but its value is in being parallelizable
  (SIMD/GPU); little benefit in a single-threaded JS library.
- **Tree Sort** — insert into a BST, then in-order traversal; O(n log n)
  average but O(n²) worst case on skewed input (degenerates like an
  unbalanced tree), and needs a self-balancing tree to guarantee
  O(n log n), which is a much larger addition (implementing a
  red-black/AVL tree) for a sort that `MergeSort`/`QuickSort` already cover.

## How to pick this back up manually

This table is the single source of truth for progress. To continue by
hand: pick the next `PENDING` row, implement `ISortAlgorithm<T>` in
`src/sorts/<Name>.ts` following [`ARCHITECTURE.md`'s extension
steps](./ARCHITECTURE.md#extending-with-a-new-algorithm), add tests, update
the README(s), commit, then flip that row to `DONE` with its commit hash.
