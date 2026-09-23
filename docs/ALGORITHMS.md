# Sortzilla: Algorithms

Companion to [`ARCHITECTURE.md`](./ARCHITECTURE.md). That doc covers *how*
an algorithm plugs into the shared pipeline; this one covers *which*
algorithms the package implements, their complexity/stability trade-offs,
and how each one works.

## Implemented algorithms (17)

All seventeen live under `src/sorts/`, are exported as functions from
`index.ts` (`bubbleSort`, `selectionSort`, `insertionSort`, `mergeSort`,
`quickSort`, `heapSort`, `countingSort`, `radixSort`, `shellSort`,
`bucketSort`, `cocktailShakerSort`, `combSort`, `timSort`, `gnomeSort`,
`cycleSort`, `bitonicSort`, `treeSort`), and follow the shared
`validateArray → algorithm → OrderBy → Object.assign` pipeline.

| Algorithm | Best | Average | Worst | Space | Stable? | Notes |
|---|---|---|---|---|---|---|
| **BubbleSort** | O(n) | O(n²) | O(n²) | O(1) | Yes | Early-exit via `swapped` flag — a single pass with no swaps stops the loop, so already-sorted input is O(n). |
| **SelectionSort** | O(n²) | O(n²) | O(n²) | O(1) | No | Always does the full n² comparisons regardless of input order; fewest swaps of any O(n²) sort (at most n-1). |
| **InsertionSort** | O(n) | O(n²) | O(n²) | O(1) | Yes | Best on nearly-sorted or small arrays; shift-and-insert. |
| **MergeSort** | O(n log n) | O(n log n) | O(n log n) | O(n) | **No** | Only algorithm here with guaranteed O(n log n) in every case; trades that for O(n) extra allocation (new arrays via `slice`/`concat`). Not stable: on equal keys the merge takes the element from the *right* run first, so tied elements can be reordered. |
| **QuickSort** | O(n log n) | O(n log n) | O(n²) | O(log n) | No | Randomized pivot by default guards the classic worst case on sorted/reverse-sorted input; `ipivot` lets the caller fix the *initial* pivot. |
| **HeapSort** | O(n log n) | O(n log n) | O(n log n) | O(1) | No | In-place, guaranteed O(n log n), but no early-exit benefit and typically slower in practice than QuickSort due to poor cache locality. |
| **CountingSort** | O(n+k) | O(n+k) | O(n+k) | O(n+k) | Ascending only | `k` = value range, capped at `MAX_RANGE = 1,000,000`. Supports integers and strings (bucketed by first char, then a stabilization pass for multi-character correctness). Tied elements keep their order when sorting ascending but are reversed when sorting descending. |
| **RadixSort** | O(d·n) | O(d·n) | O(d·n) | O(n) | Yes | `d` = number of base-10 digits in the value range (≤ ~16 for JS safe integers). Integers only (no string support — see CountingSort for that). LSD digit passes always sort ascending; descending is achieved via a complement key (`max - key`), not a final reverse, so tied elements keep their original relative order in both directions. |
| **ShellSort** | O(n log n) | O(n log²n) | O(n²) | O(1) | **No** | Generalizes `InsertionSort` with a shrinking gap sequence (`n/2, n/4, ..., 1`). Equal-keyed elements can be reordered relative to each other across different gap passes (no single pass ever swaps two equal elements directly, but different passes can still cross them). This is inherent to Shell sort in general, not a bug. |
| **BucketSort** | O(n+k) | O(n+k) | O(n²) | O(n) | Yes | The only algorithm here built for **non-integer/float** values (`CountingSort`/`RadixSort` are integers only). Distributes into `n` buckets by value, insertion-sorts each bucket, then concatenates. Worst case degrades to O(n²) when input is heavily clustered rather than roughly uniform (most elements land in one bucket). Descending order is produced by insertion-sorting each bucket descending and concatenating buckets in *reverse* index order — not by reversing the final array — so tied elements keep their original relative order in both directions. |
| **CocktailShakerSort** | O(n) | O(n²) | O(n²) | O(1) | Yes | Bidirectional bubble sort: a forward pass pushes the largest remaining value to the end, a backward pass pulls the smallest to the front, and both ends shrink each round. Same early-exit as `BubbleSort`; clears small values stuck near the end faster. |
| **CombSort** | O(n log n) | O(n²) | O(n²) | O(1) | No | Bubble sort over a shrinking gap (starts at `n`, divided by 1.3 each pass, down to 1). Typically much faster than bubble sort, close to O(n log n) in practice. Not stable: swaps span `gap` positions, so an equal-keyed element can leapfrog another one. |
| **TimSort** | O(n) | O(n log n) | O(n log n) | O(n) | Yes | Hybrid of insertion sort and merge sort: finds natural runs, extends short ones with insertion sort up to a `minRun` (32–64 for large arrays; the whole array for `n < 32`), then merges adjacent runs. Already-sorted input is one run, hence O(n). Merging copies the left run, so extra space is O(n). |
| **GnomeSort** | O(n) | O(n²) | O(n²) | O(1) | Yes | Insertion sort driven by a single moving index: swap with the previous element and step back, or step forward. Only strictly out-of-order neighbours are swapped, so ties keep their order. |
| **CycleSort** | O(n²) | O(n²) | O(n²) | O(1) | No | Does the minimum possible number of writes (at most n-1), which matters when writes are expensive; comparisons are O(n²) in every case. Places each element straight into its final position, so equal-keyed elements can be reordered. |
| **BitonicSort** | O(n log²n) | O(n log²n) | O(n log²n) | O(log n) | No | A sorting network: the compare-exchange steps depend only on the array length, never on the values. Compare-exchanges within a merge level are independent (parallel-friendly), though this library runs them sequentially. Uses the generalized variant that splits on the greatest power of two below `n`, so any length works without padding. Recursion stack is O(log n). |
| **TreeSort** | O(n log n) | O(n log n) | O(n²) | O(n) | Yes | Inserts every element into an unbalanced binary search tree, then reads it back in order. Degrades to O(n²) on already-sorted input (the tree becomes a linked list). Insertion and traversal are iterative, so a deep tree cannot overflow the call stack. Equal keys go to the right subtree, so ties keep their order. |

**Coverage**: the classic O(n²) comparison sorts (bubble/selection/insertion
plus the bubble variants cocktail shaker, comb and the insertion-style gnome
sort), gap-sequence generalizations of insertion sort (shell, comb), the
standard O(n log n) sorts (merge/quick/heap, plus the merge+insertion hybrid
tim sort and the BST-based tree sort), two non-comparison sorts for
bounded/digit-bounded integer (and, for counting sort, string) ranges, one
distribution-based sort for uniformly-spread real numbers (bucket), and two
niche ones: cycle sort (minimum writes) and bitonic sort (sorting network).

## How each algorithm works

All examples sort **ascending**; descending flips the comparison. The
arrays are tiny on purpose so every step can be followed by hand.

### BubbleSort

Repeatedly walks the array comparing neighbours and swapping them when they
are out of order. Each pass carries the largest remaining value to the end.
A pass with no swaps means the array is sorted.

```
[5, 1, 4, 2]
pass 1: swap 5,1 → swap 5,4 → swap 5,2   → [1, 4, 2, 5]
pass 2: 1,4 ok  → swap 4,2 → 4,5 ok      → [1, 2, 4, 5]
pass 3: no swaps → done                   → [1, 2, 4, 5]
```

### SelectionSort

Finds the smallest value in the unsorted part and swaps it into the next
position of the sorted part.

```
[5, 1, 4, 2]
i=0: smallest is 1 → swap with 5   → [1, 5, 4, 2]
i=1: smallest is 2 → swap with 5   → [1, 2, 4, 5]
i=2: smallest is 4, already there  → [1, 2, 4, 5]
```

### InsertionSort

Keeps a sorted prefix and takes the next element, shifting larger prefix
elements one slot right to open the spot where it belongs.

```
[5 | 1, 4, 2]   sorted prefix | rest
insert 1: shift 5      → [1, 5 | 4, 2]
insert 4: shift 5      → [1, 4, 5 | 2]
insert 2: shift 5, 4   → [1, 2, 4, 5]
```

### MergeSort

Splits the array in half until single elements remain, then merges the
sorted halves back together by repeatedly taking the smaller front element.

```
[5, 1, 4, 2]
split:  [5, 1]   [4, 2]
split:  [5] [1]  [4] [2]
merge:  [1, 5]   [2, 4]
merge:  1 < 2 → 1;  5 > 2 → 2;  5 > 4 → 4;  5    → [1, 2, 4, 5]
```

### QuickSort

Picks a pivot, moves smaller values before it and larger ones after it (the
pivot lands in its final position), then sorts each side the same way. The
pivot is random by default; `ipivot` fixes the initial one.

```
[5, 1, 4, 2, 3]   pivot = 3
partition: 1 and 2 are < 3 and move left → [1, 2, 3, 5, 4]
                                 3 is now in its final place
left  [1, 2]  → [1, 2]
right [5, 4]  → [4, 5]
result → [1, 2, 3, 4, 5]
```

### HeapSort

Builds a max-heap (every parent ≥ its children, stored in the array itself),
then repeatedly swaps the root — the largest value — to the end of the
array and restores the heap on what is left.

```
[5, 1, 4, 2, 3]
build max-heap                → [5, 3, 4, 2, 1]
move max to the end, re-heap  → [4, 3, 1, 2 | 5]
                              → [3, 2, 1 | 4, 5]
                              → [2, 1 | 3, 4, 5]
                              → [1 | 2, 3, 4, 5]
```

### CountingSort

Doesn't compare elements. It counts how many times each value occurs, turns
the counts into running totals (the total says where each value's block
ends), and writes every element straight to its position. Strings are
bucketed by their first character, then runs sharing a first character are
ordered by the full string.

```
[4, 2, 2, 3, 1]
value:      1  2  3  4
count:      1  2  1  1
cumulative: 1  3  4  5     → value 1 ends at slot 1, value 2 at slot 3, ...
place from the last element backwards → [1, 2, 2, 3, 4]
```

### RadixSort

Sorts integers digit by digit, from the least significant digit to the
most, using a stable counting pass per digit. Because each pass is stable,
the order from earlier digits survives inside later ones.

```
[170, 45, 75, 90, 802, 24, 0, 66]
ones digit:     [170, 90, 0, 802, 24, 45, 75, 66]
tens digit:     [0, 802, 24, 45, 66, 170, 75, 90]
hundreds digit: [0, 24, 45, 66, 75, 90, 170, 802]
```

Negative numbers are handled by shifting every value by the minimum;
descending sorts the complement key (`max - key`) ascending.

### ShellSort

Insertion sort that first compares elements far apart (`gap` positions), so
values travel long distances early. The gap starts at `n/2` and halves until
it reaches 1, where it is a plain insertion sort over a nearly-sorted array.

```
[8, 3, 6, 1, 5, 2]   n = 6
gap 3: 8 vs 1 → swap, 3 vs 5 ok, 6 vs 2 → swap   → [1, 3, 2, 8, 5, 6]
gap 1: insertion sort                            → [1, 2, 3, 5, 6, 8]
```

### BucketSort

Spreads the values over `n` buckets by position in the `[min, max]` range,
sorts each bucket with insertion sort, and concatenates the buckets. It
works with floats. The bucket for a value is
`floor((value - min) / (max - min) * n)`, clamped to the last bucket.

```
[0.42, 0.32, 0.25, 0.52, 0.23]   min = 0.23, max = 0.52, 5 buckets
bucket 0: [0.25, 0.23]   bucket 1: [0.32]   bucket 2: []
bucket 3: [0.42]         bucket 4: [0.52]
sort each bucket:  bucket 0 → [0.23, 0.25]
concatenate → [0.23, 0.25, 0.32, 0.42, 0.52]
```

### CocktailShakerSort

Bubble sort that alternates direction: a forward pass carries the largest
value to the end, then a backward pass carries the smallest to the front.
Both ends of the range shrink each round.

```
[2, 3, 4, 5, 1]
forward:  only 5,1 swap                      → [2, 3, 4, 1, 5]
backward: 1 moves to the front in one pass   → [1, 2, 3, 4, 5]
forward:  no swaps → done
```

Plain bubble sort would need four passes to bring the 1 to the front.

### CombSort

Bubble sort that compares elements `gap` apart instead of neighbours. The
gap starts at `n`, shrinks by a factor of 1.3 each pass, and ends at 1
(a normal bubble pass), so small values near the end move quickly.

```
[8, 4, 1, 6, 3, 7]   n = 6
gap 4: 8 vs 3 → swap                      → [3, 4, 1, 6, 8, 7]
gap 3: no swaps                           → [3, 4, 1, 6, 8, 7]
gap 2: 3 vs 1 → swap                      → [1, 4, 3, 6, 8, 7]
gap 1: swap 4,3 and swap 8,7              → [1, 3, 4, 6, 7, 8]
gap 1: no swaps → done
```

### TimSort

Looks for natural runs (already ascending stretches; strictly descending
ones are reversed), extends runs shorter than `minRun` with insertion sort,
then merges neighbouring runs, skipping merges that are already in order.
With fewer than 32 elements `minRun` equals the array length, so the whole
array becomes one run.

```
[5, 6, 7, 3, 2, 1, 9, 8]
natural run: [5, 6, 7]     (stops at 3)
extend to minRun = 8 with insertion sort:
  insert 3 → [3, 5, 6, 7]     insert 2 → [2, 3, 5, 6, 7]
  insert 1 → [1, 2, 3, 5, 6, 7]   insert 9 → same   insert 8 → [1, 2, 3, 5, 6, 7, 8, 9]
one run → no merge needed
```

With more elements, several runs are built and then merged in pairs, for
example `[1, 4, 9]` + `[2, 3, 10]` → `[1, 2, 3, 4, 9, 10]`.

### GnomeSort

A single index walks the array like a garden gnome: if the element before
it is in order, step forward; if not, swap and step back.

```
[4, 2, 5, 1]
swap 4,2 (step back) → [2, 4, 5, 1]   then 2,4 and 4,5 are ok (step forward)
swap 5,1 (step back) → [2, 4, 1, 5]
swap 4,1 (step back) → [2, 1, 4, 5]
swap 2,1 (step back) → [1, 2, 4, 5]   then walk forward to the end
```

### CycleSort

For each position, counts how many elements are smaller to know where the
element belongs, writes it straight there, picks up the element it
displaced, and repeats until the cycle closes. Every element is written at
most once into its final position.

```
[4, 2, 1, 3]
start at index 0 with 4: three smaller values → goes to index 3, picks up 3
3 has two smaller values → goes to index 2, picks up 1
1 has none smaller       → goes to index 0, cycle closed
2 was already in place   → [1, 2, 3, 4]   (3 writes)
```

### BitonicSort

A sorting network that first builds a *bitonic* sequence (one half
descending, one ascending) and then repeatedly compare-exchanges elements
half a block apart, which splits the block so every value in the left half
is ≤ every value in the right half. The same is applied to each half.

```
[3, 7, 4, 8, 6, 2, 1, 5]
sort halves in opposite directions → [8, 7, 4, 3 | 1, 2, 5, 6]
compare-exchange i with i+4        → [1, 2, 4, 3 | 8, 7, 5, 6]
repeat inside each half            → [1, 2, 3, 4 | 5, 6, 7, 8]
```

### TreeSort

Inserts each value into a binary search tree (smaller goes left, otherwise
right), then reads the tree in order: left subtree, node, right subtree.

```
[5, 3, 8, 1, 4]

      5
     / \
    3   8
   / \
  1   4

in-order → [1, 3, 4, 5, 8]
```
