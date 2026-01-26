import type { RootState } from '../../../app/providers/store';
import type { Subcategory } from '../../../api/types';

export const selectSubcategories = (state: RootState): Subcategory[] =>
  state.subcategory.subcategories;

export const selectSubcategoryById =
  (id: number) =>
  (state: RootState): Subcategory | undefined =>
    state.subcategory.subcategories.find((item) => item.id === id);
