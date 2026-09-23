import { describe, expect, it } from 'vitest';
import CocktailShakerSort from '../src/sorts/CocktailShakerSort';

type MockObjectType = {
  name: string;
  value: number;
};

describe('Cocktail Shaker Sort', () => {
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
      const cocktailShakerSort = new CocktailShakerSort();
      const sorted = cocktailShakerSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings', () => {
      const cocktailShakerSort = new CocktailShakerSort();
      const sorted = cocktailShakerSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number', () => {
      const cocktailShakerSort = new CocktailShakerSort<MockObjectType>();
      const sorted = cocktailShakerSort.sort(mockObjectToBeSorted, 'value');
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
      const cocktailShakerSort = new CocktailShakerSort<{
        name: string;
        status: string;
      }>();
      const sorted = cocktailShakerSort.sort(objectStringArray, 'status');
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
      const cocktailShakerSort = new CocktailShakerSort({ ascending: true });
      const sorted = cocktailShakerSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [3, 4, 5, 8];
      expect(result).toEqual(expected);
    });

    it('Should sort the array number descending', () => {
      const cocktailShakerSort = new CocktailShakerSort({ ascending: false });
      const sorted = cocktailShakerSort.sort(arrayToBeSorted);
      const result = [...sorted];

      const expected = [8, 5, 4, 3];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings ascending', () => {
      const cocktailShakerSort = new CocktailShakerSort({ ascending: true });
      const sorted = cocktailShakerSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['apple', 'banana', 'cherry', 'date'];
      expect(result).toEqual(expected);
    });

    it('Should sort the array of strings descending', () => {
      const cocktailShakerSort = new CocktailShakerSort({ ascending: false });
      const sorted = cocktailShakerSort.sort(stringArray);
      const result = [...sorted];

      const expected = ['date', 'cherry', 'banana', 'apple'];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by number ascending', () => {
      const cocktailShakerSort = new CocktailShakerSort<MockObjectType>({
        ascending: true,
      });
      const sorted = cocktailShakerSort.sort(mockObjectToBeSorted, 'value');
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
      const cocktailShakerSort = new CocktailShakerSort<MockObjectType>({
        ascending: false,
      });
      const sorted = cocktailShakerSort.sort(mockObjectToBeSorted, 'value');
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
      const cocktailShakerSort = new CocktailShakerSort<{
        name: string;
        status: string;
      }>({
        ascending: true,
      });
      const sorted = cocktailShakerSort.sort(objectStringArray, 'status');
      const result = [...sorted];

      const expected = [
        { name: 'and', status: 'a' },
        { name: 'or', status: 'b' },
        { name: 'but', status: 'c' },
      ];
      expect(result).toEqual(expected);
    });

    it('Should sort the object by string field descending', () => {
      const cocktailShakerSort = new CocktailShakerSort<{
        name: string;
        status: string;
      }>({
        ascending: false,
      });
      const sorted = cocktailShakerSort.sort(objectStringArray, 'status');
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
      const cocktailShakerSort = new CocktailShakerSort();
      const sorted = cocktailShakerSort.sort([]);
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should return empty array when sorting an empty object array', () => {
      const cocktailShakerSort = new CocktailShakerSort<MockObjectType>();
      const sorted = cocktailShakerSort.sort([], 'value');
      const result = [...sorted];
      expect(result).toEqual([]);
    });

    it('Should sort an array with a single element', () => {
      const cocktailShakerSort = new CocktailShakerSort();
      const sorted = cocktailShakerSort.sort([42]);
      const result = [...sorted];

      expect(result).toEqual([42]);
    });

    it('Should return the array unchanged when every element is equal', () => {
      const cocktailShakerSort = new CocktailShakerSort();
      const sorted = cocktailShakerSort.sort([7, 7, 7, 7]);
      const result = [...sorted];

      expect(result).toEqual([7, 7, 7, 7]);
    });

    it('Should sort an already-sorted array ascending', () => {
      const cocktailShakerSort = new CocktailShakerSort();
      const sorted = cocktailShakerSort.sort([1, 2, 3, 4, 5]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Should sort a reverse-sorted array ascending', () => {
      const cocktailShakerSort = new CocktailShakerSort();
      const sorted = cocktailShakerSort.sort([5, 4, 3, 2, 1]);
      const result = [...sorted];

      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    it('Should sort an already-sorted array descending', () => {
      const cocktailShakerSort = new CocktailShakerSort({ ascending: false });
      const sorted = cocktailShakerSort.sort([5, 4, 3, 2, 1]);
      const result = [...sorted];

      expect(result).toEqual([5, 4, 3, 2, 1]);
    });

    it('Should sort a reverse-sorted array descending', () => {
      const cocktailShakerSort = new CocktailShakerSort({ ascending: false });
      const sorted = cocktailShakerSort.sort([1, 2, 3, 4, 5]);
      const result = [...sorted];

      expect(result).toEqual([5, 4, 3, 2, 1]);
    });

    it('Should sort an array mixing negative and positive numbers ascending', () => {
      const cocktailShakerSort = new CocktailShakerSort();
      const sorted = cocktailShakerSort.sort([-5, 3, -1, 0, -10, 8, -3]);
      const result = [...sorted];

      expect(result).toEqual([-10, -5, -3, -1, 0, 3, 8]);
    });

    it('Should sort an array mixing negative and positive numbers descending', () => {
      const cocktailShakerSort = new CocktailShakerSort({ ascending: false });
      const sorted = cocktailShakerSort.sort([-5, 3, -1, 0, -10, 8, -3]);
      const result = [...sorted];

      expect(result).toEqual([8, 3, 0, -1, -3, -5, -10]);
    });

    it('Should sort a large array with duplicate values ascending', () => {
      const cocktailShakerSort = new CocktailShakerSort();
      const largeArray = [
        5, 3, 9, 1, 5, 7, 2, 8, 3, 0, 9, 4, 6, 3, 7, 1, 8, 2, 6, 0, 9, 4,
      ];
      const sorted = cocktailShakerSort.sort(largeArray);
      const result = [...sorted];

      const expected = [...largeArray].sort((a, b) => a - b);
      expect(result).toEqual(expected);
    });

    it('Should sort a large array with duplicate values descending', () => {
      const cocktailShakerSort = new CocktailShakerSort({ ascending: false });
      const largeArray = [
        5, 3, 9, 1, 5, 7, 2, 8, 3, 0, 9, 4, 6, 3, 7, 1, 8, 2, 6, 0, 9, 4,
      ];
      const sorted = cocktailShakerSort.sort(largeArray);
      const result = [...sorted];

      const expected = [...largeArray].sort((a, b) => b - a);
      expect(result).toEqual(expected);
    });

    // Cocktail Shaker sort is a bidirectional variant of Bubble sort and,
    // like it, is stable: it only swaps adjacent elements and never swaps
    // two elements that compare equal, so ties keep their original
    // relative order.
    it('Should keep the original relative order of objects with a tied field value when sorting ascending', () => {
      const cocktailShakerSort = new CocktailShakerSort<{
        id: number;
        value: number;
      }>({
        ascending: true,
      });
      const sorted = cocktailShakerSort.sort(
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

    it('Should keep the original relative order of objects with a tied field value when sorting descending', () => {
      const cocktailShakerSort = new CocktailShakerSort<{
        id: number;
        value: number;
      }>({
        ascending: false,
      });
      const sorted = cocktailShakerSort.sort(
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
  });
});
