# @drixev/sortzilla

<DESCRIPTION>  
A TypeScript/JavaScript library that provides classic **sorting algorithms** with a simple and function-oriented API.

## Installation

```bash
npm install @drixev/sortzilla
```


## Usage

```ts
import { bubbleSort, quickSort } from '@drixev/sortzilla';

const result = bubbleSort({ array: [5, 3, 8, 1] });

console.log([...result]); // [1, 3, 5, 8]
console.log(result.byDesc()); // [8, 5, 3, 1]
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


## API

### Method

```ts
function bubbleSort<T extends SortTypes>(props: SortProps<T>);
```

### Params Options

### `sort(props: SortProps)`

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



Returns a sorted array with:

```ts
interface IOrderSort<T> {
  byDesc(): T[];
  byAsc(): T[];
}
```


## Example with Objects

```ts
import { mergeSort } from '@drixev/sortzilla';

const result = mergeSort({
  array: [
    { id: 3, name: 'Alice' },
    { id: 1, name: 'Bob' },
    { id: 2, name: 'Charlie' },
  ],
  field: 'id',
  ascending: true,
});

console.log([...result]);
// [{ id: 1, name: "Bob" }, { id: 2, name: "Charlie" }, { id: 3, name: "Alice" }]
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

