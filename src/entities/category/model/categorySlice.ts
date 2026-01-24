import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
//import categoriesData from '../../../../public/db/category.json';

export interface Category {
  id: number;
  name: string;
  color: string;
}

export interface СategoryState {
  categories: Category[];
  errorText: string;
}

const categoryInitialState: СategoryState = {
  categories: [],
  errorText: '',
};

export const getCategory = createAsyncThunk<Category[]>('category/getCaterory', async () => {
  const response = await fetch('/db/category.json');
  if (!response.ok) {
    throw new Error('Ошибка при загрузке категорий');
  }
  const data: Category[] = await response.json();
  return data;
});

const categorySlice = createSlice({
  name: 'category',
  initialState: categoryInitialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getCategory.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(getCategory.rejected, (state, action) => {
        state.errorText = action.error.message || 'Ошибка при загрузке категорий';
      });
  },
});

export default categorySlice.reducer;
