export type SortProp = { ascending?: boolean };

export type SortTypes = string | number | object;

export interface SortProps<T extends SortTypes> {
  array: T[];
  field?: T extends object ? keyof T : undefined;
  ascending?: boolean;
}
