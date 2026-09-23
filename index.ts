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
  const bitonicSort = new BitonicSort<T>({ ascending });
  return bitonicSort.sort(array, field);
}

export function bubbleSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const bubbleSort = new BubbleSort<T>({ ascending });
  return bubbleSort.sort(array, field);
}

export function bucketSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const bucketSort = new BucketSort<T>({ ascending });
  return bucketSort.sort(array, field);
}

export function cocktailShakerSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const cocktailShakerSort = new CocktailShakerSort<T>({ ascending });
  return cocktailShakerSort.sort(array, field);
}

export function combSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const combSort = new CombSort<T>({ ascending });
  return combSort.sort(array, field);
}

export function countingSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const cointingSort = new CountingSort<T>({ ascending });
  return cointingSort.sort(array, field);
}

export function cycleSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const cycleSort = new CycleSort<T>({ ascending });
  return cycleSort.sort(array, field);
}

export function gnomeSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const gnomeSort = new GnomeSort<T>({ ascending });
  return gnomeSort.sort(array, field);
}

export function heapSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const heapSort = new HeapSort<T>({ ascending });
  return heapSort.sort(array, field);
}

export function insertionSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const insertionSort = new InsertionSort<T>({ ascending });
  return insertionSort.sort(array, field);
}

export function mergeSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const mergeSort = new MergeSort<T>({ ascending });
  return mergeSort.sort(array, field);
}

export function quickSort<T extends SortTypes>(
  props: SortProps<T> & { ipivot?: number },
) {
  const { ascending, array, field, ipivot } = props;
  const quickSort = new QuickSort<T>({ ascending, ipivot });
  return quickSort.sort(array, field);
}

export function radixSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const radixSort = new RadixSort<T>({ ascending });
  return radixSort.sort(array, field);
}

export function selectionSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const selectionSort = new SelectionSort<T>({ ascending });
  return selectionSort.sort(array, field);
}

export function shellSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const shellSort = new ShellSort<T>({ ascending });
  return shellSort.sort(array, field);
}

export function timSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const timSort = new TimSort<T>({ ascending });
  return timSort.sort(array, field);
}

export function treeSort<T extends SortTypes>(props: SortProps<T>) {
  const { ascending, array, field } = props;
  const treeSort = new TreeSort<T>({ ascending });
  return treeSort.sort(array, field);
}
