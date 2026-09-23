import { describe, expect, it } from 'vitest';
import BitonicSort from '../src/sorts/BitonicSort';

type MockObjectType = {
  name: string;
  value: number;
};

function makeRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

describe('Bitonic Sort', () => {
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
      const bitonicSort = new BitonicSort();
      const sorted = bitonicSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings', () => {
      const bitonicSort = new BitonicSort();
      const sorted = bitonicSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number', () => {
      const bitonicSort = new BitonicSort<MockObjectType>();
      const sorted = bitonicSort.sort(mockObjectToBeSorted, 'value');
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
      const bitonicSort = new BitonicSort<{ name: string; status: string }>();
      const sorted = bitonicSort.sort(objectStringArray, 'status');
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
      const bitonicSort = new BitonicSort({ ascending: true });
      const sorted = bitonicSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array number descending', () => {
      const bitonicSort = new BitonicSort({ ascending: false });
      const sorted = bitonicSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [8, 5, 4, 3];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings ascending', () => {
      const bitonicSort = new BitonicSort({ ascending: true });
      const sorted = bitonicSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings descending', () => {
      const bitonicSort = new BitonicSort({ ascending: false });
      const sorted = bitonicSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['date', 'cherry', 'banana', 'apple'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number ascending', () => {
      const bitonicSort = new BitonicSort<MockObjectType>({ ascending: true });
      const sorted = bitonicSort.sort(mockObjectToBeSorted, 'value');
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
      const bitonicSort = new BitonicSort<MockObjectType>({ ascending: false });
      const sorted = bitonicSort.sort(mockObjectToBeSorted, 'value');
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
      const bitonicSort = new BitonicSort<{ name: string; status: string }>({
        ascending: true,
      });
      const sorted = bitonicSort.sort(objectStringArray, 'status');
      const result = [...sorted];

      const expected = [
        { name: 'and', status: 'a' },
        { name: 'or', status: 'b' },
        { name: 'but', status: 'c' },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string field descending', () => {
      const bitonicSort = new BitonicSort<{ name: string; status: string }>({
        ascending: false,
      });
      const sorted = bitonicSort.sort(objectStringArray, 'status');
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
      const bitonicSort = new BitonicSort();
      const sorted = bitonicSort.sort([]);
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should return empty array when sorting an empty object array', () => {
      const bitonicSort = new BitonicSort<MockObjectType>();
      const sorted = bitonicSort.sort([], 'value');
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should sort an array with a single element', () => {
      const bitonicSort = new BitonicSort();
      const sorted = bitonicSort.sort([42]);
      const result = [...sorted];

      expect(result).toEqual([42]);
    });

    it('Should return the array unchanged when every element is equal', () => {
      const bitonicSort = new BitonicSort();
      const sorted = bitonicSort.sort([7, 7, 7, 7]);
      const result = [...sorted];

      expect(result).toEqual([7, 7, 7, 7]);
    });

    it('Should sort a 2-element array', () => {
      const bitonicSort = new BitonicSort();
      const sorted = bitonicSort.sort([2, 1]);
      const result = [...sorted];

      expect(result).toEqual([1, 2]);
    });

    it('Should sort an already-sorted array ascending', () => {
      const bitonicSort = new BitonicSort();
      const sorted = bitonicSort.sort([1, 2, 3, 4, 5]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Should sort a reverse-sorted array ascending', () => {
      const bitonicSort = new BitonicSort();
      const sorted = bitonicSort.sort([5, 4, 3, 2, 1]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Should sort an already-sorted array descending', () => {
      const bitonicSort = new BitonicSort({ ascending: false });
      const sorted = bitonicSort.sort([5, 4, 3, 2, 1]);
      const result = [...sorted];

      expect(result).toEqual([5, 4, 3, 2, 1]);
    });

    it('Should sort a reverse-sorted array descending', () => {
      const bitonicSort = new BitonicSort({ ascending: false });
      const sorted = bitonicSort.sort([1, 2, 3, 4, 5]);
      const result = [...sorted];

      expect(result).toEqual([5, 4, 3, 2, 1]);
    });

    it('Should sort an array mixing negative and positive numbers ascending', () => {
      const bitonicSort = new BitonicSort();
      const sorted = bitonicSort.sort([-5, 3, -1, 0, -10, 8, -3]);
      const result = [...sorted];

      expect(result).toEqual([-10, -5, -3, -1, 0, 3, 8]);
    });

    it('Should sort an array mixing negative and positive numbers descending', () => {
      const bitonicSort = new BitonicSort({ ascending: false });
      const sorted = bitonicSort.sort([-5, 3, -1, 0, -10, 8, -3]);
      const result = [...sorted];

      expect(result).toEqual([8, 3, 0, -1, -3, -5, -10]);
    });

    it('Should sort floating point numbers', () => {
      const bitonicSort = new BitonicSort();
      const sorted = bitonicSort.sort([0.5, -1.25, 3.75, 0.25, 2]);
      const result = [...sorted];

      expect(result).toEqual([-1.25, 0.25, 0.5, 2, 3.75]);
    });

    it('Should sort a large array with duplicate values ascending', () => {
      const bitonicSort = new BitonicSort();
      const largeArray = [
        5, 3, 9, 1, 5, 7, 2, 8, 3, 0, 9, 4, 6, 3, 7, 1, 8, 2, 6, 0, 9, 4,
      ];
      const sorted = bitonicSort.sort(largeArray);
      const result = [...sorted];

      const expected = [...largeArray].sort((a, b) => a - b);
      expect(result).toEqual(expected);
    });

    it('Should sort a large array with duplicate values descending', () => {
      const bitonicSort = new BitonicSort({ ascending: false });
      const largeArray = [
        5, 3, 9, 1, 5, 7, 2, 8, 3, 0, 9, 4, 6, 3, 7, 1, 8, 2, 6, 0, 9, 4,
      ];
      const sorted = bitonicSort.sort(largeArray);
      const result = [...sorted];

      const expected = [...largeArray].sort((a, b) => b - a);
      expect(result).toEqual(expected);
    });

    it('Should sort random arrays of different lengths against the native sort', () => {
      const random = makeRandom(42);

      for (const length of [2, 3, 10, 50, 200]) {
        const input = Array.from({ length }, () =>
          Math.floor(random() * 100 - 50),
        );

        const asc = [...new BitonicSort().sort(input)];
        const desc = [...new BitonicSort({ ascending: false }).sort(input)];

        expect(asc).toEqual([...input].sort((a, b) => a - b));
        expect(desc).toEqual([...input].sort((a, b) => b - a));
      }
    });
  });

  // The sorting network natively needs power-of-two lengths, so every
  // length from 0 to 100 (and a few larger ones) is checked in both directions.
  describe('Non power-of-two lengths', () => {
    it('Should sort odd and prime lengths', () => {
      const bitonicSort = new BitonicSort();

      expect([...bitonicSort.sort([3, 1, 2])]).toEqual([1, 2, 3]);
      expect([...bitonicSort.sort([5, 4, 3, 2, 1])]).toEqual([1, 2, 3, 4, 5]);
      expect([...bitonicSort.sort([7, 6, 5, 4, 3, 2, 1])]).toEqual([
        1, 2, 3, 4, 5, 6, 7,
      ]);
    });

    it('Should sort strings with a non power-of-two length', () => {
      const bitonicSort = new BitonicSort({ ascending: false });
      const sorted = bitonicSort.sort(['pear', 'fig', 'kiwi', 'apple', 'lime']);

      expect([...sorted]).toEqual(['pear', 'lime', 'kiwi', 'fig', 'apple']);
    });

    it('Should sort objects by field with a non power-of-two length', () => {
      const bitonicSort = new BitonicSort<MockObjectType>();
      const sorted = bitonicSort.sort(
        [
          { name: 'e', value: 9 },
          { name: 'a', value: 2 },
          { name: 'c', value: 7 },
          { name: 'b', value: 1 },
          { name: 'd', value: 5 },
        ],
        'value',
      );

      expect([...sorted].map((item) => item.name)).toEqual([
        'b',
        'a',
        'd',
        'c',
        'e',
      ]);
    });

    it('Should sort every length from 0 to 100 against the native sort', () => {
      const random = makeRandom(7);

      for (let length = 0; length <= 100; length++) {
        const input = Array.from({ length }, () =>
          Math.floor(random() * 40 - 20),
        );

        const asc = [...new BitonicSort().sort(input)];
        const desc = [...new BitonicSort({ ascending: false }).sort(input)];

        expect(asc).toEqual([...input].sort((a, b) => a - b));
        expect(desc).toEqual([...input].sort((a, b) => b - a));
      }
    });

    it('Should sort larger power-of-two and non power-of-two lengths', () => {
      const random = makeRandom(99);

      for (const length of [255, 256, 257, 1000, 1024, 1025]) {
        const input = Array.from({ length }, () => random() * 1000 - 500);

        const asc = [...new BitonicSort().sort(input)];
        const desc = [...new BitonicSort({ ascending: false }).sort(input)];

        expect(asc).toEqual([...input].sort((a, b) => a - b));
        expect(desc).toEqual([...input].sort((a, b) => b - a));
      }
    });

    it('Should not lose or invent elements when values look like padding sentinels', () => {
      const input = [
        Infinity,
        -Infinity,
        Number.MAX_SAFE_INTEGER,
        Number.MIN_SAFE_INTEGER,
        0,
      ];

      expect([...new BitonicSort().sort(input)]).toEqual([
        -Infinity,
        Number.MIN_SAFE_INTEGER,
        0,
        Number.MAX_SAFE_INTEGER,
        Infinity,
      ]);
    });
  });

  // NOTE: bitonic sort is NOT stable — elements with equal keys can be
  // reordered relative to each other. These tests only check that ties are
  // grouped correctly and that no element is lost or duplicated.
  describe('Ties (unstable)', () => {
    it('Should order objects by the tied field and keep every element ascending', () => {
      const bitonicSort = new BitonicSort<{ id: number; value: number }>({
        ascending: true,
      });
      const sorted = bitonicSort.sort(
        [
          { id: 1, value: 5 },
          { id: 2, value: 5 },
          { id: 3, value: 1 },
        ],
        'value',
      );
      const result = [...sorted];

      expect(result.map((item) => item.value)).toEqual([1, 5, 5]);
      expect(result.map((item) => item.id).sort()).toEqual([1, 2, 3]);
    });

    it('Should order objects by the tied field and keep every element descending', () => {
      const bitonicSort = new BitonicSort<{ id: number; value: number }>({
        ascending: false,
      });
      const sorted = bitonicSort.sort(
        [
          { id: 1, value: 5 },
          { id: 2, value: 5 },
          { id: 3, value: 1 },
        ],
        'value',
      );
      const result = [...sorted];

      expect(result.map((item) => item.value)).toEqual([5, 5, 1]);
      expect(result.map((item) => item.id).sort()).toEqual([1, 2, 3]);
    });

    it('Should sort a larger array with many ties in both directions without losing elements', () => {
      const random = makeRandom(2024);
      const input = Array.from({ length: 300 }, (_, id) => ({
        id,
        value: Math.floor(random() * 6),
      }));

      for (const ascending of [true, false]) {
        const result = [
          ...new BitonicSort<{ id: number; value: number }>({ ascending }).sort(
            input,
            'value',
          ),
        ];

        const expectedValues = input
          .map((item) => item.value)
          .sort((a, b) => (ascending ? a - b : b - a));

        expect(result.map((item) => item.value)).toEqual(expectedValues);
        expect(result.map((item) => item.id).sort((a, b) => a - b)).toEqual(
          input.map((item) => item.id),
        );
      }
    });
  });

  describe('Input handling', () => {
    it('Should not mutate the original array', () => {
      const bitonicSort = new BitonicSort();
      const original = [5, 3, 8, 1];
      const originalCopy = [...original];

      bitonicSort.sort(original);

      expect(original).toEqual(originalCopy);
    });

    it('Should throw when the field does not exist in all objects', () => {
      const bitonicSort = new BitonicSort<MockObjectType>();

      expect(() =>
        bitonicSort.sort(
          [{ name: 'apple', value: 1 }, { name: 'date' } as MockObjectType],
          'value',
        ),
      ).toThrow('Field "value" does not exist in all objects of the array.');
    });

    it('Should throw when the field is not a string', () => {
      const bitonicSort = new BitonicSort<MockObjectType>();

      expect(() =>
        bitonicSort.sort(
          [{ name: 'apple', value: 1 }],
          1 as unknown as keyof MockObjectType,
        ),
      ).toThrow('Field must be a string.');
    });

    it('Should throw when an element is not an object and a field is given', () => {
      const bitonicSort = new BitonicSort<MockObjectType>();

      expect(() =>
        bitonicSort.sort(
          [{ name: 'apple', value: 1 }, 5 as unknown as MockObjectType],
          'value',
        ),
      ).toThrow('Field "value" does not exist in all objects of the array.');
    });
  });
});
