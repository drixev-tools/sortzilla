import { describe, expect, it } from 'vitest';
import TimSort from '../src/sorts/TimSort';

type MockObjectType = {
  name: string;
  value: number;
};

// deterministic PRNG so failures are reproducible
function makeRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

describe('Tim Sort', () => {
  const mockObjectToBeSorted = [
    { name: 'banana', value: 5 },
    { name: 'apple', value: 3 },
    { name: 'cherry', value: 8 },
    { name: 'date', value: 4 },
  ];

  const arrayToBeSorted = [5, 3, 8, 4];
  const stringArray = ['banana', 'cherry', 'apple', 'date'];
  const objectStringArray = [
    { name: 'and', status: 'a' },
    { name: 'or', status: 'b' },
    { name: 'but', status: 'c' },
  ];

  describe('Sort by default', () => {
    it('Should sort the array number', () => {
      const timSort = new TimSort();
      const sorted = timSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings', () => {
      const timSort = new TimSort();
      const sorted = timSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number', () => {
      const timSort = new TimSort<MockObjectType>();
      const sorted = timSort.sort(mockObjectToBeSorted, 'value');
      const result = [...sorted];

      const expected = [
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string field', () => {
      const timSort = new TimSort<{ name: string; status: string }>();
      const sorted = timSort.sort(objectStringArray, 'status');
      const result = [...sorted];

      const expected = [
        { name: 'and', status: 'a' },
        { name: 'or', status: 'b' },
        { name: 'but', status: 'c' },
      ];
      expect(result).toEqual(expected);
    });
  });

  describe('Sort using constructor', () => {
    it('Should sort the array number ascending', () => {
      const timSort = new TimSort({ ascending: true });
      const sorted = timSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array number descending', () => {
      const timSort = new TimSort({ ascending: false });
      const sorted = timSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [8, 5, 4, 3];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings ascending', () => {
      const timSort = new TimSort({ ascending: true });
      const sorted = timSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings descending', () => {
      const timSort = new TimSort({ ascending: false });
      const sorted = timSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['date', 'cherry', 'banana', 'apple'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number ascending', () => {
      const timSort = new TimSort<MockObjectType>({ ascending: true });
      const sorted = timSort.sort(mockObjectToBeSorted, 'value');
      const result = [...sorted];

      const expected = [
        { name: 'apple', value: 3 },
        { name: 'date', value: 4 },
        { name: 'banana', value: 5 },
        { name: 'cherry', value: 8 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number descending', () => {
      const timSort = new TimSort<MockObjectType>({ ascending: false });
      const sorted = timSort.sort(mockObjectToBeSorted, 'value');
      const result = [...sorted];

      const expected = [
        { name: 'cherry', value: 8 },
        { name: 'banana', value: 5 },
        { name: 'date', value: 4 },
        { name: 'apple', value: 3 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string field ascending', () => {
      const timSort = new TimSort<{ name: string; status: string }>({
        ascending: true,
      });
      const sorted = timSort.sort(objectStringArray, 'status');
      const result = [...sorted];

      const expected = [
        { name: 'and', status: 'a' },
        { name: 'or', status: 'b' },
        { name: 'but', status: 'c' },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string field descending', () => {
      const timSort = new TimSort<{ name: string; status: string }>({
        ascending: false,
      });
      const sorted = timSort.sort(objectStringArray, 'status');
      const result = [...sorted];

      const expected = [
        { name: 'but', status: 'c' },
        { name: 'or', status: 'b' },
        { name: 'and', status: 'a' },
      ];
      expect(result).toEqual(expected);
    });
  });

  describe('Edge cases', () => {
    it('Should return empty array when sorting an empty array', () => {
      const timSort = new TimSort();
      const sorted = timSort.sort([]);
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should return empty array when sorting an empty object array', () => {
      const timSort = new TimSort<MockObjectType>();
      const sorted = timSort.sort([], 'value');
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should sort an array with a single element', () => {
      const timSort = new TimSort();
      const sorted = timSort.sort([42]);
      const result = [...sorted];

      expect(result).toEqual([42]);
    });

    it('Should return the array unchanged when every element is equal', () => {
      const timSort = new TimSort();
      const sorted = timSort.sort([7, 7, 7, 7]);
      const result = [...sorted];

      expect(result).toEqual([7, 7, 7, 7]);
    });

    it('Should sort a 2-element array', () => {
      const timSort = new TimSort();
      const sorted = timSort.sort([2, 1]);
      const result = [...sorted];

      expect(result).toEqual([1, 2]);
    });

    it('Should sort an already-sorted array ascending', () => {
      const timSort = new TimSort();
      const sorted = timSort.sort([1, 2, 3, 4, 5]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Should sort a reverse-sorted array ascending', () => {
      const timSort = new TimSort();
      const sorted = timSort.sort([5, 4, 3, 2, 1]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Should sort an already-sorted array descending', () => {
      const timSort = new TimSort({ ascending: false });
      const sorted = timSort.sort([5, 4, 3, 2, 1]);
      const result = [...sorted];

      expect(result).toEqual([5, 4, 3, 2, 1]);
    });

    it('Should sort a reverse-sorted array descending', () => {
      const timSort = new TimSort({ ascending: false });
      const sorted = timSort.sort([1, 2, 3, 4, 5]);
      const result = [...sorted];

      expect(result).toEqual([5, 4, 3, 2, 1]);
    });

    it('Should sort an array mixing negative and positive numbers ascending', () => {
      const timSort = new TimSort();
      const sorted = timSort.sort([-5, 3, -1, 0, -10, 8, -3]);
      const result = [...sorted];

      expect(result).toEqual([-10, -5, -3, -1, 0, 3, 8]);
    });

    it('Should sort an array mixing negative and positive numbers descending', () => {
      const timSort = new TimSort({ ascending: false });
      const sorted = timSort.sort([-5, 3, -1, 0, -10, 8, -3]);
      const result = [...sorted];

      expect(result).toEqual([8, 3, 0, -1, -3, -5, -10]);
    });

    it('Should sort floating point numbers', () => {
      const timSort = new TimSort();
      const sorted = timSort.sort([0.5, -1.25, 3.75, 0.25, 2]);
      const result = [...sorted];

      expect(result).toEqual([-1.25, 0.25, 0.5, 2, 3.75]);
    });

    it('Should sort a large array with duplicate values ascending', () => {
      const timSort = new TimSort();
      const largeArray = [
        5, 3, 9, 1, 5, 7, 2, 8, 3, 0, 9, 4, 6, 3, 7, 1, 8, 2, 6, 0, 9, 4,
      ];
      const sorted = timSort.sort(largeArray);
      const result = [...sorted];

      const expected = [...largeArray].sort((a, b) => a - b);
      expect(result).toEqual(expected);
    });

    it('Should sort a large array with duplicate values descending', () => {
      const timSort = new TimSort({ ascending: false });
      const largeArray = [
        5, 3, 9, 1, 5, 7, 2, 8, 3, 0, 9, 4, 6, 3, 7, 1, 8, 2, 6, 0, 9, 4,
      ];
      const sorted = timSort.sort(largeArray);
      const result = [...sorted];

      const expected = [...largeArray].sort((a, b) => b - a);
      expect(result).toEqual(expected);
    });
  });

  describe('Runs and merging (arrays longer than the minimum run)', () => {
    it('Should sort a long already-sorted array (single natural run)', () => {
      const input = Array.from({ length: 500 }, (_, i) => i);
      const result = [...new TimSort().sort(input)];

      expect(result).toEqual(input);
    });

    it('Should sort a long strictly reverse-sorted array', () => {
      const input = Array.from({ length: 500 }, (_, i) => 500 - i);
      const result = [...new TimSort().sort(input)];

      expect(result).toEqual([...input].reverse());
    });

    it('Should sort a long array made of alternating ascending and descending runs', () => {
      const input: number[] = [];
      for (let block = 0; block < 12; block++) {
        for (let i = 0; i < 40; i++) {
          input.push(block % 2 === 0 ? block * 100 + i : block * 100 - i);
        }
      }
      const result = [...new TimSort().sort(input)];

      expect(result).toEqual([...input].sort((a, b) => a - b));
    });

    it('Should sort a long array with many duplicates ascending and descending', () => {
      const random = makeRandom(7);
      const input = Array.from({ length: 1000 }, () =>
        Math.floor(random() * 10),
      );

      const asc = [...new TimSort().sort(input)];
      const desc = [...new TimSort({ ascending: false }).sort(input)];

      expect(asc).toEqual([...input].sort((a, b) => a - b));
      expect(desc).toEqual([...input].sort((a, b) => b - a));
    });

    it('Should sort random arrays of many different lengths, including run-boundary sizes', () => {
      const random = makeRandom(42);
      const lengths = [
        2, 3, 31, 32, 33, 63, 64, 65, 66, 100, 127, 128, 129, 257, 1023, 2000,
      ];

      for (const length of lengths) {
        const input = Array.from({ length }, () =>
          Math.floor(random() * 1000 - 500),
        );

        const asc = [...new TimSort().sort(input)];
        const desc = [...new TimSort({ ascending: false }).sort(input)];

        expect(asc).toEqual([...input].sort((a, b) => a - b));
        expect(desc).toEqual([...input].sort((a, b) => b - a));
      }
    });

    it('Should sort a long array of strings', () => {
      const random = makeRandom(99);
      const input = Array.from({ length: 300 }, () =>
        random().toString(36).slice(2, 8),
      );

      const result = [...new TimSort().sort(input)];

      expect(result).toEqual([...input].sort());
    });

    it('Should sort a long object array by field', () => {
      const random = makeRandom(5);
      const input = Array.from({ length: 300 }, (_, id) => ({
        id,
        value: Math.floor(random() * 50),
      }));

      const result = [
        ...new TimSort<{ id: number; value: number }>().sort(input, 'value'),
      ];

      expect(result.map((item) => item.value)).toEqual(
        input.map((item) => item.value).sort((a, b) => a - b),
      );
    });
  });

  describe('Stability', () => {
    it('Should keep the original relative order of objects with a tied field value ascending', () => {
      const timSort = new TimSort<{ id: number; value: number }>({
        ascending: true,
      });
      const sorted = timSort.sort(
        [
          { id: 1, value: 5 },
          { id: 2, value: 5 },
          { id: 3, value: 1 },
        ],
        'value',
      );
      const result = [...sorted];

      const expected = [
        { id: 3, value: 1 },
        { id: 1, value: 5 },
        { id: 2, value: 5 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should keep the original relative order of objects with a tied field value descending', () => {
      const timSort = new TimSort<{ id: number; value: number }>({
        ascending: false,
      });
      const sorted = timSort.sort(
        [
          { id: 1, value: 5 },
          { id: 2, value: 5 },
          { id: 3, value: 1 },
        ],
        'value',
      );
      const result = [...sorted];

      const expected = [
        { id: 1, value: 5 },
        { id: 2, value: 5 },
        { id: 3, value: 1 },
      ];
      expect(result).toEqual(expected);
    });

    it('Should stay stable across runs and merges on a long array with many ties', () => {
      const random = makeRandom(2024);
      const input = Array.from({ length: 2000 }, (_, id) => ({
        id,
        value: Math.floor(random() * 8),
      }));

      for (const ascending of [true, false]) {
        const result = [
          ...new TimSort<{ id: number; value: number }>({ ascending }).sort(
            input,
            'value',
          ),
        ];

        const expected = [...input].sort((a, b) =>
          a.value === b.value
            ? a.id - b.id
            : ascending
              ? a.value - b.value
              : b.value - a.value,
        );
        expect(result).toEqual(expected);
      }
    });

    it('Should keep tied elements in original order when a strictly descending run is reversed', () => {
      const input = [
        { id: 1, value: 9 },
        { id: 2, value: 7 },
        { id: 3, value: 7 },
        { id: 4, value: 3 },
      ];

      const result = [
        ...new TimSort<{ id: number; value: number }>().sort(input, 'value'),
      ];

      expect(result.map((item) => item.id)).toEqual([4, 2, 3, 1]);
    });
  });
});
