# Sortzilla Architecture

## Overview

Sortzilla is a small TypeScript library that implements seven classic sorting
algorithms behind a single, uniform functional API. It has no runtime
dependencies, compiles to both ESM and CJS via `tsup`, and ships type
declarations for consumers.

```
npm package: @drixev/sortzilla
entry point: index.ts
```

## Module layout

```
index.ts                       Public API: one exported function per algorithm
src/
  typeProps.ts                 SortProp = { ascending?: boolean }
  interfaces/
    IAlgorithmSort.ts          ISortAlgorithm<T>: sort(array, field?) contract
    IOrderSort.ts               IOrderSort<T>: byAsc()/byDesc() contract
  utils/
    validation.ts               validateArray(): input checking + defensive copy
    getter.ts                    field-access helpers (plain value vs. object[field])
  sorts/
    BubbleSort.ts
    CountingSort.ts
    HeapSort.ts
    InsertionSort.ts
    MergeSort.ts
    QuickSort.ts
    SelectionSort.ts
    orderBy/
      orderBy.ts                OrderBy(): builds the byAsc()/byDesc() helpers
```

## Core abstractions

### `ISortAlgorithm<T>`

Every algorithm is a class implementing:

```ts
sort(array: T[], field?: keyof T): T[] & IOrderSort<T>;
```

`T` is constrained to `string | number | object`. When `T` is an object,
`field` selects the property to compare; for primitives `field` is omitted
and elements are compared directly.

Each class takes sort-wide options in its constructor (`SortProp`, i.e.
`{ ascending?: boolean }`), so direction is fixed per instance, while `field`
is supplied per call to `sort()`.

### `IOrderSort<T>` / `OrderBy`

Every `sort()` result is decorated (via `Object.assign`) with `byAsc()` and
`byDesc()`, produced by `OrderBy(array, field)`. This lets a caller flip
order on an already-sorted result without re-running the algorithm:

```ts
const result = insertionSort({ array: [4, 2, 7, 1] });
result.byDesc(); // re-orders without re-invoking InsertionSort
```

`byAsc`/`byDesc` are implemented with the native `Array.prototype.sort`
(comparator based on `<`/`>`), independent of the algorithm that produced
the array.

### Public function wrappers (`index.ts`)

`index.ts` does not export the algorithm classes directly. Instead it
exports one function per algorithm (`bubbleSort`, `quickSort`, ...), each of
which:

1. Accepts a single `props` object: `{ array, field?, ascending? }`
   (`quickSort` also accepts `ipivot?`).
2. Instantiates the corresponding class with the constructor options.
3. Calls `.sort(array, field)` and returns the result.

This is the only supported entry point; the classes under `src/sorts/` are
implementation detail, not part of the published surface (they're not
re-exported from `index.ts`).

## Shared pipeline every algorithm follows

```
sort(array, field)
  1. validateArray(array, field)   -- type/shape checks, returns a working array
  2. run the algorithm-specific comparison/swap logic
  3. OrderBy(result, field)        -- build byAsc/byDesc
  4. Object.assign(result, orderComplement) -- attach them to the array
  5. return result
```

`validateArray` (`src/utils/validation.ts`):
- Always returns a shallow copy (`.slice()`) of the input array — callers'
  arrays are never mutated by any sort function.
- Returns `[]` immediately for an empty array when a `field` is given.
- Throws if `field` isn't a string, or if any element lacks that field.

`getter.ts` centralizes "read the value to compare": `getFieldValue` (object
+ field), `getCurrentValue` (value or `value[field]` depending on whether
`field` is set), used throughout the `sorts/` classes instead of duplicating
the ternary in every algorithm.

## Algorithm notes

| Algorithm      | Technique                          | In-place vs. new array   |
|----------------|-------------------------------------|---------------------------|
| BubbleSort     | adjacent swap, shrinking pass        | in-place on `validateArray`'s copy |
| SelectionSort  | repeated min/max selection           | in-place on `validateArray`'s copy |
| InsertionSort  | shift-and-insert                     | in-place on `validateArray`'s copy |
| HeapSort       | build max/min heap, repeated extract | in-place on `validateArray`'s copy |
| MergeSort      | recursive divide + merge             | builds new arrays via `slice`/`concat` |
| QuickSort      | Lomuto partition, random pivot by default | in-place on `validateArray`'s copy |
| CountingSort   | counting/bucket by integer key, with a stabilization pass for strings | builds a new `output` array |

Every algorithm returns a fresh array — `validateArray` always copies, so
the caller's input array is never mutated.

QuickSort's partition picks a random index by default (guarding against the
classic O(n²) worst case on sorted/reverse-sorted input). It additionally
accepts `ipivot`: if set (`>= 0`), the **initial** partition uses that index
as the pivot's starting value instead of a random one — the chosen element
is still swapped into place and partitioned around normally, it's not
assumed pre-sorted. Every recursive sub-partition after the first reverts to
random selection; `firstLoop` instance state (reset on each `sort()` call)
tracks whether the override still applies.

CountingSort supports `number` (integers only — non-integers throw) and
`string` fields/elements. Strings are bucketed by first-character code for
the O(n+k) counting pass, then a same-first-character run is stabilized by a
full-string comparison, so multi-character strings still sort correctly.
The counting range (`max - min + 1`) is capped at 1,000,000; exceeding it
throws rather than risking a runaway allocation.

## Type-level design

- `SortTypes = string | number | object` bounds what's sortable.
- `field?: T extends object ? keyof T : undefined` is a conditional type
  that forces `field` to be required-shaped only for object arrays — for
  primitive arrays its type collapses to `undefined`, i.e. "must be
  omitted." This is enforced by TypeScript at the call site, not at
  runtime (runtime checks are `validateArray`'s job).
- `SortProps<T>` is defined once in `src/typeProps.ts` and imported by
  `index.ts`; each of the seven wrapper functions still repeats the same
  constructor-call pattern (`const { ascending, array, field } = props; new
  XSort(...); return xSort.sort(array, field);`) since a shared generic
  runner would need to reconcile differing constructor options across
  algorithms (e.g. `QuickSort`'s `ipivot`).

## Build & tooling

- **Build**: `tsup` (`tsup.config.ts`) bundles `index.ts` to
  `dist/index.js` (ESM) and `dist/index.cjs` (CJS), minified, with `.d.ts`
  generation, target `es2020`.
- **Types**: `tsconfig.json`, strict mode on, `noUnusedLocals`/
  `noUnusedParameters` etc. left off (commented out).
- **Lint/format**: ESLint flat config (`eslint.config.js`) with
  `typescript-eslint` recommended rules + Prettier as a lint rule.
- **Tests**: Vitest (`vitest.config.ts`), globals on, V8 coverage with
  thresholds (80% lines/functions/statements, 75% branches), scoped to
  `src/**/*.ts`.
- **Size check**: `check/check-gzip-size.js` reports raw/gzip size of
  `dist/index.js`.
- **CI**:
  - `.github/workflows/ci.yml` runs on every push to `main` and every pull
    request: install, lint, build, check-size, dry-run pack, test, and
    coverage.
  - `.github/workflows/npm-publish.yml` runs on release or manual dispatch:
    one job repeats the same install/lint/build/check-size/pack/test steps;
    a second job (needs the first) builds again and publishes to npm using
    `NPM_TOKEN`, which needs publish rights to the `@drixev` scope.

## Data flow (single call)

```
caller
  -> bubbleSort({ array, field?, ascending? })      [index.ts]
    -> new BubbleSort({ ascending })                 [src/sorts/BubbleSort.ts]
    -> .sort(array, field)
       -> validateArray(array, field)                [src/utils/validation.ts]
       -> algorithm loop using getFieldValue/getCurrentValue [src/utils/getter.ts]
       -> OrderBy(result, field)                      [src/sorts/orderBy/orderBy.ts]
       -> Object.assign(result, { byAsc, byDesc })
  <- T[] & { byAsc(): T[]; byDesc(): T[] }
```

## Extending with a new algorithm

1. Add `src/sorts/NewSort.ts` implementing `ISortAlgorithm<T>`, following the
   shared pipeline above (`validateArray` → algorithm → `OrderBy` →
   `Object.assign`).
2. Export a wrapper function from `index.ts` mirroring the existing ones.
3. Add tests under `__test__/NewSort.test.ts` and cover it in
   `__test__/index.test.ts`.
4. Update `README.md` / `README.npm.md`'s "Supported Algorithms" list.
