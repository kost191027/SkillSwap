import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { getUsers } from '../../../api/';
import type { User } from '../../../api/types';

// ---------- THUNK ----------
export const getUsersThunk = createAsyncThunk<User[]>(
  'users/fetchAll',
  async () => {
    const users = await getUsers();
    return users;
  }
);

// ---------- TYPES ----------
export interface ToggleLikePayload {
  currentUserId: number;
  targetUserId: number;
}

export type NewUserPayload = Omit<User, 'id' | 'liked' | 'likedUserIds'>;

export type UpdateUserPayload = {
  id: number;
  changes: Partial<Omit<User, 'id' | 'liked' | 'likedUserIds'>>;
};

export interface UserState {
  users: User[];
  nextUserId: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: UserState = {
  users: [],
  nextUserId: 51,
  isLoading: false,
  error: null,
};

// ---------- SLICE ----------
export const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    // регистрация: добавляем нового пользователя
    addUser: (state, action: PayloadAction<NewUserPayload>) => {
      const newUser: User = {
        id: state.nextUserId,
        ...action.payload,
        liked: 0,
        likedUserIds: [],
      };

      state.users.push(newUser);
      state.nextUserId += 1;
    },

    // редактирование: обновляем поля
    updateUser: (state, action: PayloadAction<UpdateUserPayload>) => {
      const { id, changes } = action.payload;
      const user = state.users.find(u => u.id === id);
      if (!user) return;

      Object.assign(user, changes);
    },

    // лайки:
    // - добавляем/убираем targetUserId из likedUserIds текущего пользователя
    // - обновляем счетчик лайков
    toggleLike: (state, action: PayloadAction<ToggleLikePayload>) => {
      const { currentUserId, targetUserId } = action.payload;

      // запрет лайкать самого себя
      if (currentUserId === targetUserId) return;

      const currentUser = state.users.find(u => u.id === currentUserId);
      const targetUser = state.users.find(u => u.id === targetUserId);

      // если кого-то не нашли — выходим
      if (!currentUser || !targetUser) return;

      const hasLike = currentUser.likedUserIds.includes(targetUserId);

      if (hasLike) {
        // убираем лайк
        currentUser.likedUserIds =
          currentUser.likedUserIds.filter(id => id !== targetUserId);

        // уменьшаем счётчик лайков, но не ниже 0
        targetUser.liked = Math.max(0, targetUser.liked - 1);
      } else {
        // добавляем лайк
        currentUser.likedUserIds.push(targetUserId);
        targetUser.liked += 1;
      }
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getUsersThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getUsersThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload;

        // вычисляем следующий id на основе загруженных пользователей
        const maxId = action.payload.reduce((max, u) => Math.max(max, u.id), 0);
        state.nextUserId = maxId + 1;
      })
      .addCase(getUsersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Ошибка загрузки пользователей';
      });
  },
});

export const { addUser, updateUser, toggleLike } = userSlice.actions;
export default userSlice.reducer;
