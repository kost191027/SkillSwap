import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Skill } from '../../../api/types';
import { getSkills } from '../../../api/';

interface SkillsState {
  skills: Skill[];
  isLoading: boolean;
  error: string | null;
}

const initialState: SkillsState = {
  skills: [],
  isLoading: false,
  error: null,
};

export const fetchSkills = createAsyncThunk<Skill[]>('skills/fetchSkills', async () => {
  const data: Skill[] = await getSkills();
  return data;
});

const skillsSlice = createSlice({
  name: 'skills',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSkills.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSkills.fulfilled, (state, action) => {
        state.skills = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchSkills.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка загрузки навыков';
        state.isLoading = false;
      });
  },
});

export default skillsSlice.reducer;
