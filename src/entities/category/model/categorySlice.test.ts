import { expect, test, describe, beforeEach } from '@jest/globals';
import { configureStore } from '@reduxjs/toolkit';
import { type RootState } from '../../../app/providers/store';
import { categoryReducer, selectCategories, selectCategoryById, type Category } from './index';

describe('тесты селекторов', () => {
  let store: ReturnType<typeof configureStore>;

  const initialCategories: Category[] = [
    { id: 1, name: 'Бизнес и карьера', color: '#4361ee' },
    { id: 2, name: 'Иностранные языки', color: '#7209b7' },
    { id: 3, name: 'Дом и уют', color: '#f9c74f' },
    { id: 4, name: 'Творчество и искусство', color: '#ff6b6b' },
    { id: 5, name: 'Образование и развитие', color: '#4cc9f0' },
    { id: 6, name: 'Здоровье и лайфстайл', color: '#4ade80' },
  ];

  beforeEach(() => {
    store = configureStore({
      reducer: { category: categoryReducer },
      preloadedState: {
        category: {
          categories: initialCategories,
          errorText: '',
        },
      },
    });
  });

  test('получение всех категорий', () => {
    const state = store.getState() as RootState;
    const expectedData = initialCategories;
    const cateoriesAll: Category[] = selectCategories(state);
    expect(cateoriesAll).toEqual(expectedData);
  });
  test('получение категории по Id', () => {
    const state = store.getState() as RootState;
    const expectedData = {
      id: 3,
      name: 'Дом и уют',
      color: '#f9c74f',
    };
    const categoryById: Category | undefined = selectCategoryById(3)(state);
    expect(categoryById).toEqual(expectedData);
  });
});
