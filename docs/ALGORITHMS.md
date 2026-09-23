# Sortzilla: Algorithms — Present & Implementation Plan

Companion to [`ARCHITECTURE.md`](./ARCHITECTURE.md). That doc covers *how*
an algorithm plugs into the shared pipeline; this one covers *which*
algorithms exist today, their complexity/stability trade-offs, and tracks
the plan to add the remaining common algorithms — one at a time, each in
its own commit, following the exact pattern already used by the seven
below.

## Currently implemented (10)

All ten live under `src/sorts/`, are exported as functions from
`index.ts` (`bubbleSort`, `selectionSort`, `insertionSort`, `mergeSort`,
`quickSort`, `heapSort`, `countingSort`, `radixSort`, `shellSort`,
`bucketSort`), and follow the shared `validateArray → algorithm →
OrderBy → Object.assign` pipeline.

| Algorithm | Best | Average | Worst | Space | Stable? | Notes |
|---|---|---|---|---|---|---|
| **BubbleSort** | O(n) | O(n²) | O(n²) | O(1) | Yes | Early-exit via `swapped` flag — a single pass with no swaps stops the loop, so already-sorted input is O(n). |
| **SelectionSort** | O(n²) | O(n²) | O(n²) | O(1) | No | Always does the full n² comparisons regardless of input order; fewest swaps of any O(n²) sort (at most n-1). |
| **InsertionSort** | O(n) | O(n²) | O(n²) | O(1) | Yes | Best on nearly-sorted or small arrays; shift-and-insert. |
| **MergeSort** | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes | Only algorithm here with guaranteed O(n log n) in every case; trades that for O(n) extra allocation (new arrays via `slice`/`concat`). |
| **QuickSort** | O(n log n) | O(n log n) | O(n²) | O(log n) | No | Randomized pivot by default guards the classic worst case on sorted/reverse-sorted input; `ipivot` lets the caller fix the *initial* pivot. |
| **HeapSort** | O(n log n) | O(n log n) | O(n log n) | O(1) | No | In-place, guaranteed O(n log n), but no early-exit benefit and typically slower in practice than QuickSort due to poor cache locality. |
| **CountingSort** | O(n+k) | O(n+k) | O(n+k) | O(n+k) | Yes | `k` = value range, capped at `MAX_RANGE = 1,000,000`. Supports integers and strings (bucketed by first char, then a stabilization pass for multi-character correctness). |
| **RadixSort** | O(d·n) | O(d·n) | O(d·n) | O(n) | Yes | `d` = number of base-10 digits in the value range (≤ ~16 for JS safe integers). Integers only (no string support — see CountingSort for that). LSD digit passes always sort ascending; descending is achieved via a complement key (`max - key`), not a final reverse, so tied elements keep their original relative order in both directions, matching every comparison-based sort here. |
| **ShellSort** | O(n log n) | O(n log²n) | O(n²) | O(1) | **No** | Generalizes `InsertionSort` with a shrinking gap sequence (`n/2, n/4, ..., 1`). Unlike every other comparison-based sort in this library, ShellSort is **not stable** — confirmed with a fuzz test: equal-keyed elements can be reordered relative to each other across different gap passes (no single pass ever swaps two equal elements directly, but different passes can still cross them). This is inherent to Shell sort in general, not a bug. |
| **BucketSort** | O(n+k) | O(n+k) | O(n²) | O(n) | Yes | The only algorithm here that supports **non-integer/float** values (`CountingSort`/`RadixSort` are integers only). Distributes into `n` buckets by value, insertion-sorts each bucket, then concatenates. Worst case degrades to O(n²) when input is heavily clustered rather than roughly uniform (most elements land in one bucket). Descending order is produced by insertion-sorting each bucket descending and concatenating buckets in *reverse* index order — not by reversing the final array — so tied elements keep their original relative order in both directions (independently fuzz-tested, 300k trials, no violations). |

**Coverage today**: the classic O(n²) comparison sorts (bubble/selection/
insertion), one gap-sequence generalization of insertion sort (shell), the
two standard "divide and conquer" O(n log n) sorts (merge/quick), one
in-place O(n log n) sort (heap), two non-comparison sorts for
bounded/digit-bounded integer (and, for counting sort, string) ranges, and
one distribution-based sort for uniformly-spread real numbers (bucket).

## Implementation plan (10 candidates)

Each row is added **individually** — its own `src/sorts/<Name>.ts`, its own
wrapper export in `index.ts`, its own test file, its own README update, and
its own local commit — so progress is visible one commit at a time instead
of a single large batch.

**Current scope**: rows 1-3 (Radix, Shell, Bucket — the "High priority"
group) are done as of this pass. Rows 4-10 stay `PENDING` until picked up
in a future pass; see [How to pick this back up
manually](#how-to-pick-this-back-up-manually).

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
| 1 | Radix Sort | High | O(d·(n+k)) | DONE | `01e8591` |
| 2 | Shell Sort | High | O(n log²n) | DONE | `a8bb06c` |
| 3 | Bucket Sort | High | O(n+k) | DONE | `2b09579` |
| 4 | Cocktail Shaker Sort | Medium | O(n²) | DONE | `e99666d` |
| 5 | Comb Sort | Medium | O(n²) worst, ~O(n log n) practical | DONE | `1ea8aec` |
| 6 | Tim Sort | Medium | O(n log n) | DONE | `b3b1c65` |
| 7 | Gnome Sort | Low | O(n²) | DONE | `98260c1` |
| 8 | Cycle Sort | Low | O(n²) | DONE | `f918d2b` |
| 9 | Bitonic Sort | Low | O(n log²n) | DONE | `b2b3f13` |
| 10 | Tree Sort | Low | O(n log n) avg, O(n²) worst | DONE | — |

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
