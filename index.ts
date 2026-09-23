import BitonicSort from './src/sorts/BitonicSort';
import BubbleSort from './src/sorts/BubbleSort';
import BucketSort from './src/sorts/BucketSort';
import CocktailShakerSort from './src/sorts/CocktailShakerSort';
import CombSort from './src/sorts/CombSort';
import CountingSort from './src/sorts/CountingSort';
import CycleSort from './src/sorts/CycleSort';
import GnomeSort from './src/sorts/GnomeSort';
import HeapSort from './src/sorts/HeapSort';
import InsertionSort from './src/sorts/InsertionSort';
import MergeSort from './src/sorts/MergeSort';
import QuickSort from './src/sorts/QuickSort';
import RadixSort from './src/sorts/RadixSort';
import SelectionSort from './src/sorts/SelectionSort';
import ShellSort from './src/sorts/ShellSort';
import TimSort from './src/sorts/TimSort';
import TreeSort from './src/sorts/TreeSort';
import { SortProps, SortTypes } from './src/typeProps';

export function bitonicSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const bitonicSort = new BitonicSort({ ascending });
  return bitonicSort.sort(array, field);
}

export function bubbleSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const bubbleSort = new BubbleSort({ ascending });
  return bubbleSort.sort(array, field);
}

export function bucketSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const bucketSort = new BucketSort({ ascending });
  return bucketSort.sort(array, field);
}

export function cocktailShakerSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const cocktailShakerSort = new CocktailShakerSort({ ascending });
  return cocktailShakerSort.sort(array, field);
}

export function combSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const combSort = new CombSort({ ascending });
  return combSort.sort(array, field);
}

export function countingSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const cointingSort = new CountingSort({ ascending });
  return cointingSort.sort(array, field);
}

export function cycleSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const cycleSort = new CycleSort({ ascending });
  return cycleSort.sort(array, field);
}

export function gnomeSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const gnomeSort = new GnomeSort({ ascending });
  return gnomeSort.sort(array, field);
}

export function heapSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const heapSort = new HeapSort({ ascending });
  return heapSort.sort(array, field);
}

export function insertionSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const insertionSort = new InsertionSort({ ascending });
  return insertionSort.sort(array, field);
}

export function mergeSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const mergeSort = new MergeSort({ ascending });
  return mergeSort.sort(array, field);
}

export function quickSort<T extends SortTypes>(
  props: SortProps<T> & { ipivot?: number },
) {
  const { ascending, array, field, ipivot } = props;
  const quickSort = new QuickSort({ ascending, ipivot });
  return quickSort.sort(array, field);
}

export function radixSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const radixSort = new RadixSort({ ascending });
  return radixSort.sort(array, field);
}

export function selectionSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const selectionSort = new SelectionSort({ ascending });
  return selectionSort.sort(array, field);
}

export function shellSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const shellSort = new ShellSort({ ascending });
  return shellSort.sort(array, field);
}

export function timSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const timSort = new TimSort({ ascending });
  return timSort.sort(array, field);
}

export function treeSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const treeSort = new TreeSort({ ascending });
  return treeSort.sort(array, field);
}
