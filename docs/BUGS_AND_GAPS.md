# Sortzilla: Bugs & Gaps

Findings from a manual code review, grouped by severity. Items marked
**(verified)** were reproduced by running code from this repo. All items
below have since been fixed — see the "Fix applied" note under each one.
The original diagnosis is kept as context for *why* the fix looks the way
it does.

## High severity

### 1. `bubbleSort`, `heapSort`, `insertionSort`, `selectionSort` mutated the caller's input array (verified) — FIXED

`validateArray()` (`src/utils/validation.ts`) returned the caller's
original array reference, unsliced, whenever `field` was not provided, so
every in-place algorithm silently mutated the caller's array.

**Fix applied**: `validateArray` now always returns `input.slice()`,
regardless of whether `field` is set. Every algorithm (including
`QuickSort`, after item #4 below) now returns a copy. Covered by a new
non-mutation test for all seven public sort functions in
`__test__/index.test.ts`.

### 2. `CountingSort` threw on an empty array (verified) — FIXED

`countingSort({ array: [] })` threw `RangeError: Invalid array length`
because `Math.min(...[])`/`Math.max(...[])` produce `±Infinity`, making
`range` negative.

**Fix applied**: `CountingSort.sort()` now returns `[]` (with `OrderBy`
attached) immediately when the validated array is empty, matching every
other algorithm. Covered by new tests in `__test__/CoutingSort.test.ts`.

### 3. `QuickSort`'s `ipivot: 0` was silently ignored — FIXED

`this.ipivotStart && ...` treated `ipivot: 0` (a valid index) as falsy and
silently fell back to the default pivot.

**Fix applied**: the check now uses
`this.ipivotStart !== undefined && this.ipivotStart >= 0` everywhere
(both the initial bounds check and the pivot-selection check in `quick()`).
Covered by a new `ipivot: 0` test in `__test__/QuickSort.test.ts`.

### 3b. `QuickSort`'s custom pivot bypassed partitioning entirely and produced incorrect sorts — newly found while fixing #3, FIXED

While adding test coverage for #3, `QuickSort({ ipivot: 1 }).sort([5, 3, 8,
4])` was found to return `[5, 3, 4, 8]` — **not sorted**. This was a
pre-existing bug, not something introduced by the fixes above: the original
`quick()` took the caller-supplied `ipivot` index and treated it as if the
element were *already* in its final sorted position, recursing on
`[low, pivot-1]` / `[pivot+1, high]` without ever partitioning the array
around that pivot's value. It only "worked" in the existing test
(`ipivot: 1` on `[5, 3, 8, 4]`, expecting `[3, 4, 5, 8]`) by coincidence.
This test was already failing before any of the fixes in this document —
it just never ran, because CI only triggered on release (see #14).

**Fix applied**: `partition()` now accepts an optional pivot index. When
given, it swaps that element to the end and runs the normal partition scan
around it — so a custom `ipivot` picks which *value* seeds the initial
split, and still gets correctly placed by the partition, instead of being
assumed pre-sorted. Verified: the previously-failing test now passes, and a
second regression test (`ipivot: 1` sorting two different arrays across two
calls on the same instance) was added.

### 4. `QuickSort` skipped validation for arrays of length ≤ 1 — FIXED

The `array.length <= 1` short-circuit ran before `validateArray`, so an
invalid `field` never threw for 1-element arrays, and the raw (unsliced)
input array was returned.

**Fix applied**: `sort()` now calls `validateArray` first, then
special-cases `result.length <= 1`, matching every other algorithm. This
also removed a since-unreachable dead `result.length === 0` check that
existed further down in the original code.

## Medium severity

### 5. Package name mismatch between `package.json`, README, and CI — RESOLVED

`package.json` named the package `@drixev-tools/sortzilla`, while
README/CI/the actual published npm package all pointed to a different
scope. Checked against the npm registry: `@drixev/sortzilla` was the
real published package (deprecated), `@drixev-tools/sortzilla` didn't
exist.

**Resolution**: at the user's direction, this was treated as an
intentional rename to **`@drixev/sortzilla`**. `package.json`'s `name` is
now `@drixev/sortzilla`; `repository.url` still points at the actual git
host (`github.com/drixev-tools/sortzilla`, matching the `origin` remote,
since that's independent of the npm publish scope); README.md/README.npm.md
install instructions and badges were updated to match.

**Not fixed by this change** (outside code-review/repo scope): the CI
publish job (`.github/workflows/npm-publish.yml`) still uses
`NPM_TOKEN`. Publishing under the new `@drixev` scope
will need an npm token with publish rights to that scope/user — the
existing token (scoped for the `drixev-tools` org) may not have permission.
This requires generating a new npm token and updating the GitHub secret,
which has to happen on npm/GitHub directly.

### 6. `QuickSort`'s "random pivot" documentation didn't match the implementation — FIXED

The docs claimed `ipivot: -1` (the default) meant random pivot selection,
but the implementation always used the Lomuto partition's last element.

**Fix applied**: rather than watering down the docs, `partition()` now
actually randomizes pivot selection whenever no explicit `ipivot` override
applies (swaps a random index in `[low, high]` to the end before
partitioning). This also hardens `QuickSort` against its classic O(n²)
worst case on already-sorted/reverse-sorted input. Sort correctness is
independent of pivot choice, so this doesn't affect any existing
expected-output test.

### 7. `QuickSort`'s custom pivot only applies to the very first partition call — CLARIFIED (behavior kept, docs fixed)

`firstLoop` instance state means a custom `ipivot` only affects the
top-level split, not every recursive partition. Left as-is: an absolute
array index has no well-defined meaning as a pivot for a recursive
sub-range without a design decision about relative-vs-absolute indexing,
which was out of scope for a bug fix. Documented instead.

**Fix applied**: README.md and README.npm.md now state explicitly that a
non-negative `ipivot` "only fixes the pivot for the initial partition of
the whole array; recursive sub-partitions always use a random pivot."

### 8. `QuickSort` instances were not safely reusable across multiple `sort()` calls — FIXED

`firstLoop` was only ever set to `false`, never reset, so a second
`.sort()` call on the same instance silently stopped honoring `ipivot`.

**Fix applied**: `sort()` now resets `this.firstLoop = true` on every call.
Covered by a new test that calls `.sort()` twice on the same `QuickSort`
instance with a custom `ipivot` and checks both calls sort correctly.

### 9. `CountingSort` silently produced wrong results for multi-character strings and non-integers — FIXED

- Strings were reduced to `charCodeAt(0)`, so strings sharing a first
  character (e.g. `['bob', 'bat']`) sorted incorrectly.
- Non-integer numbers (e.g. `1.5`) were used directly as array indices,
  silently corrupting the counting step instead of erroring.
- No bound on `range = max - min + 1`, so widely-spread integers (e.g.
  `[0, 1_000_000_000]`) could allocate a huge array with no guard.

**Fix applied**:
- After the counting-by-first-character placement, `CountingSort` now runs
  a stabilization pass (`stabilizeStringRuns`) that re-sorts each
  contiguous run of equal-first-character elements by their full string
  value, respecting `ascending`. Covered by new tests with colliding first
  letters (plain strings and object fields).
- Non-integer numeric values (plain or via `field`) now throw
  `'CountingSort only supports integer numbers.'` instead of silently
  corrupting output. Covered by new tests.
- `range` is now capped at `MAX_RANGE = 1_000_000`; exceeding it throws a
  clear error suggesting a different algorithm. Covered by a new test.

### 10. `tsconfig.json` `include` referenced a file that doesn't exist — FIXED

`"include": ["src", "index.js"]` pointed at a nonexistent `index.js`; the
real entry point is `index.ts`.

**Fix applied**: changed to `"include": ["src", "index.ts"]`.

## Low severity / code quality

### 11. `HeapSort.isValidHapify` — naming and generic shadowing — FIXED

Typo (`Hapify` → `Heapify`) and a redundant method-level `<T>` generic
shadowing the class's own `T`.

**Fix applied**: renamed to `isValidHeapify` and dropped the shadowing
generic parameter (the method now uses the class's `T` directly).

### 12. `npm start` script was broken — FIXED

`npx tsc index.ts && node index.js` didn't compile `src/**/*.ts` (no
project/tsconfig applied when a file is passed directly to `tsc`) and had
no runnable demo behind it.

**Fix applied**: changed to `npx tsx index.ts`, which runs the TypeScript
entry point directly without a stray compiled `index.js` artifact.
Verified it now runs cleanly.

### 13. Duplicated `SortProps<T>` shape — PARTIALLY ADDRESSED

`index.ts` declared its own local `SortProps<T>` instead of a shared type.

**Fix applied**: extracted `SortProps<T>` (and the underlying `SortTypes`
union) into `src/typeProps.ts` and imported it from `index.ts`, removing
the duplicate inline declaration. The seven wrapper functions' bodies
(`const { ascending, array, field } = props; new XSort(...); return
xSort.sort(array, field);`) were left as-is — a generic `runSort()` helper
would need to reconcile differing constructor options across algorithms
(e.g. `QuickSort`'s `ipivot`), which is a larger refactor than this pass
covers.

### 14. No CI on regular pushes/PRs — FIXED

`.github/workflows/npm-publish.yml` only ran on release or manual dispatch,
so regressions (including #3b above) could land on `main` undetected.

**Fix applied**: added `.github/workflows/ci.yml`, running
lint/build/check-size/pack/test/coverage on every push to `main` and every
pull request.

## Test-coverage gaps — ALL ADDRESSED

All six gaps originally listed here now have covering tests:
`CountingSort.sort([])`, `QuickSort` with `ipivot: 0`, non-mutation checks
for all seven public sort functions, `CountingSort` with colliding
first-character strings, `CountingSort` with non-integer numbers, and
calling `.sort()` twice on the same `QuickSort` instance with a custom
pivot.
