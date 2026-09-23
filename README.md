# 🔢 @drixev/sortzilla

[![npm version](https://img.shields.io/npm/v/@drixev/sortzilla.svg)](https://www.npmjs.com/package/@drixev/sortzilla)
[![License](https://img.shields.io/npm/l/@drixev/sortzilla.svg)](LICENSE)

<DESCRIPTION>  
A TypeScript/JavaScript library that provides classic **sorting algorithms** with a clean, extensible, and function-oriented API.

## Installation

```bash
npm install @drixev/sortzilla
# or
yarn add @drixev/sortzilla
```

## Supported Algorithms

- Bubble Sort
- Insertion Sort
- Selection Sort
- Merge Sort
- Quick Sort
- Heap Sort
- Counting Sort
- Radix Sort
- Shell Sort
- Bucket Sort
- Cocktail Shaker Sort
- Comb Sort
- Tim Sort
- Gnome Sort
- Cycle Sort
- Bitonic Sort
- Tree Sort


## Usage

Each algorithm is implemented as a **function**.  
You can use and call them directly.

### Example with Numbers

```ts
import { bubbleSort, timSort } from '@drixev/sortzilla';

const result = bubbleSort({ array: [5, 3, 8, 1] });
console.log([...result]); // [1, 3, 5, 8]

// Reuse helper functions
console.log(result.byDesc()); // [8, 5, 3, 1]
console.log(result.byAsc()); // [1, 3, 5, 8]

// Every algorithm shares the same API
console.log([...timSort({ array: [5, 3, 8, 1, 9, 2] })]); // [1, 2, 3, 5, 8, 9]
```

### Example with Strings

```ts
import { selectionSort, gnomeSort } from '@drixev/sortzilla';

const result = selectionSort({
  array: ['z', 'a', 'd', 'b'],
  ascending: false,
});

console.log([...result]); // ["z", "d", "b", "a"]

const fruits = gnomeSort({
  array: ['pear', 'apple', 'fig', 'banana'],
  ascending: false,
});

console.log([...fruits]); // ["pear", "fig", "banana", "apple"]
```

### Example with Objects

```ts
import { mergeSort, treeSort } from '@drixev/sortzilla';

type User = { id: number; name: string };

const users: User[] = [
  { id: 3, name: 'Alice' },
  { id: 1, name: 'Bob' },
  { id: 2, name: 'Charlie' },
];

const result = mergeSort({ array: users, field: 'id', ascending: true });

console.log([...result]);
// [{ id: 1, name: "Bob" }, { id: 2, name: "Charlie" }, { id: 3, name: "Alice" }]

const byTree = treeSort({ array: users, field: 'id' });

console.log([...byTree]);
// [{ id: 1, name: "Bob" }, { id: 2, name: "Charlie" }, { id: 3, name: "Alice" }]
```

### More Algorithms

```ts
import { bitonicSort, cycleSort } from '@drixev/sortzilla';

console.log([...bitonicSort({ array: [10, 30, 11, 20, 4, 330, 21, 110] })]);
// [4, 10, 11, 20, 21, 30, 110, 330]

const cycled = cycleSort({ array: [4, 2, 7, 1, 3] });

console.log([...cycled]); // [1, 2, 3, 4, 7]
console.log(cycled.byDesc()); // [7, 4, 3, 2, 1]
```


## API

### Method

```ts
function bubbleSort<T extends SortTypes>(props: SortProps<T>);
```

### Params Options

### `sort(props: SortProps)`

```ts
type SortTypes = string | number | object;

interface SortProps<T extends SortTypes> {
  array: T[];
  field?: T extends object ? keyof T : undefined;
  ascending?: boolean;
}
```

--props:::

- `array` → input array (`number[] | string[] | object[]`).
- `field` → (optional) field key if sorting objects.
- `ascending` _(boolean, default: true)_ → sort order.

**QuickSort** accepts an additional option:

```ts
type QuickSortProp = SortProps<T> & { ipivot?: number };
```

- `ipivot` _(number, default: -1)_ → index for pivot selection (-1 = random).
  A non-negative `ipivot` only fixes the pivot for the **initial** partition
  of the whole array; recursive sub-partitions always use a random pivot.



Returns a sorted array with extra helpers:

```ts
interface IOrderSort<T> {
  byDesc(): T[];
  byAsc(): T[];
}
```

## Example Switching Order Without Re-Sorting

```ts
import { insertionSort } from '@drixev/sortzilla';
const result = insertionSort({ array: [4, 2, 7, 1] });

console.log([...result]); // [1, 2, 4, 7]
console.log(result.byDesc()); // [7, 4, 2, 1]
```

## 📄 License

This project is licensed under the [MIT License](LICENSE) © [drixev](https://github.com/drixev)

## Support ❤️

I built this extension to help others and keep it free. If it adds value to
your workflow, consider supporting it:

- Star the repository
- Share it with other developers
- Send feedback and suggestions
- [Buy me a coffee](https://buymeacoffee.com/drixev)
- [GitHub Sponsors](https://github.com/sponsors/drixev)
