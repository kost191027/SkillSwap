import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { getUsers } from '../../../api/';
import type { User } from '../../../api/types';

// ---------- THUNK ----------
export const getUsersThunk = createAsyncThunk<User[]>('users/fetchAll', async () => {
  const users = await getUsers();
  return users;
});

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
  currentUser: User | null;
  nextUserId: number;
  isLoading: boolean;
  error: string | null;
}

const getStoredUser = (): User | null => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

const initialState: UserState = {
  users: [],
  currentUser: getStoredUser(),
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

    // Базовые экшены для управления состоянием (валидация/авторизация)
    setCurrentUser: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload;
      if (action.payload) {
        localStorage.setItem('currentUser', JSON.stringify(action.payload));
      } else {
        localStorage.removeItem('currentUser');
      }
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // редактирование: обновляем поля
    updateUser: (state, action: PayloadAction<UpdateUserPayload>) => {
      const { id, changes } = action.payload;
      const user = state.users.find((u) => u.id === id);
      if (!user) return;

      Object.assign(user, changes);
      if (state.currentUser?.id === id) {
        state.currentUser = { ...user };
        localStorage.setItem('currentUser', JSON.stringify(state.currentUser));
      }
    },

    // лайки
    toggleLike: (state, action: PayloadAction<ToggleLikePayload>) => {
      const { currentUserId, targetUserId } = action.payload;
      if (currentUserId === targetUserId) return;

      const currentUser = state.users.find((u) => u.id === currentUserId);
      const targetUser = state.users.find((u) => u.id === targetUserId);

      if (!currentUser || !targetUser) return;

      const hasLike = currentUser.likedUserIds?.includes(targetUserId);

      if (hasLike) {
        currentUser.likedUserIds = currentUser.likedUserIds?.filter((id) => id !== targetUserId);
        targetUser.liked = Math.max(0, (targetUser.liked ?? 0) - 1);
      } else {
        if (!currentUser.likedUserIds) currentUser.likedUserIds = [];
        currentUser.likedUserIds.push(targetUserId);
        targetUser.liked = (targetUser.liked ?? 0) + 1;
      }

      if (state.currentUser?.id === currentUserId) {
        state.currentUser = { ...currentUser };
        localStorage.setItem('currentUser', JSON.stringify(state.currentUser));
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUsersThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getUsersThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload;
        const maxId = action.payload.reduce((max, u) => Math.max(max, u.id), 0);
        state.nextUserId = maxId + 1;
      })
      .addCase(getUsersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Ошибка загрузки пользователей';
      });
  },
});

export const { addUser, updateUser, toggleLike, setCurrentUser, setError } = userSlice.actions;
export default userSlice.reducer;
