import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { getUsers } from '../../../api/';
import type { User, UserFromJson } from '../../../api/types';

// ---------- THUNK ----------
export const getUsersThunk = createAsyncThunk<UserFromJson[]>(
  'users/fetchAll',
  async () => {
    const users = await getUsers();
    return users as UserFromJson[];
  }
);

// ---------- TYPES ----------
export type Credentials = {
  id: number;
  email: string;
  password: string;
};

export type NewUserPayload = {
  profile: Omit<User, 'id' | 'liked' | 'likedUserIds'>;
  email: string;
  password: string;
};

export type UpdateUserPayload = {
  id: number;
  changes: Partial<Omit<User, 'id' | 'liked' | 'likedUserIds'>> & {
    email?: string;
    password?: string;
  };
};

export interface ToggleLikePayload {
  currentUserId: number;
  targetUserId: number;
}

export interface UserState {
  users: User[];
  credentialsByEmail: Record<string, Credentials>;
  nextUserId: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: UserState = {
  users: [],
  credentialsByEmail: {},
  nextUserId: 51,
  isLoading: false,
  error: null,
};

// ---------- SLICE ----------
export const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    // регистрация: добавляем нового пользователя + сохраняем креденшалы
    addUser: (state, action: PayloadAction<NewUserPayload>) => {
      const { profile, email, password } = action.payload;

      // email должен быть уникальным
      if (state.credentialsByEmail[email]) {
        state.error = 'Пользователь с таким email уже существует';
        return;
      }

      const id = state.nextUserId;

      const newUser: User = {
        id,
        ...profile,
        liked: 0,
        likedUserIds: [],
      };

      state.users.push(newUser);
      state.credentialsByEmail[email] = { id, email, password };
      state.nextUserId += 1;
    },

    // редактирование: обновляем профильные поля + (опционально) email/password
    updateUser: (state, action: PayloadAction<UpdateUserPayload>) => {
      const { id, changes } = action.payload;
      const user = state.users.find(u => u.id === id);
      if (!user) return;

      // --- 1) обновляем профиль
      const { email, password, ...profileChanges } = changes;
      Object.assign(user, profileChanges);

      // --- 2) обновляем креденшалы
      if (email !== undefined || password !== undefined) {
        // найдём текущие креды по userId
        const currentEntry = Object.values(state.credentialsByEmail).find(c => c.id === id);

        // если кредов ещё нет — создадим запись, но email обязателен
        if (!currentEntry) {
          if (!email) return; // без email некуда класть
          if (state.credentialsByEmail[email]) {
            state.error = 'Пользователь с таким email уже существует';
            return;
          }
          state.credentialsByEmail[email] = { id, email, password: password ?? '' };
          return;
        }

        const oldEmail = currentEntry.email;
        const nextEmail = email ?? oldEmail;
        const nextPassword = password ?? currentEntry.password;

        // если меняем email — проверим уникальность
        if (nextEmail !== oldEmail && state.credentialsByEmail[nextEmail]) {
          state.error = 'Пользователь с таким email уже существует';
          return;
        }

        // если email поменялся — переносим запись в новый ключ
        if (nextEmail !== oldEmail) {
          delete state.credentialsByEmail[oldEmail];
          state.credentialsByEmail[nextEmail] = { id, email: nextEmail, password: nextPassword };
        } else {
          // иначе просто обновим пароль (и email оставим)
          state.credentialsByEmail[oldEmail] = { id, email: oldEmail, password: nextPassword };
        }
      }
    },

    // лайки + счетчик liked у targetUser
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
    // сбросить ошибку (например, при изменении email в форме)
    clearUsersError: (state) => {
      state.error = null;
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

        // 1) users: кладём профиль без email/password
        const loaded = action.payload;
        state.users = loaded.map(({ email, password, ...user }) => user);

        // 2) credentialsByEmail: строим из загруженных данных
        state.credentialsByEmail = {};
        for (const u of loaded) {
          state.credentialsByEmail[u.email] = { id: u.id, email: u.email, password: u.password };
        }

        // 3) nextUserId
        const maxId = state.users.reduce((max, u) => Math.max(max, u.id), 0);
        state.nextUserId = maxId + 1;
      })
      .addCase(getUsersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Ошибка загрузки пользователей';
      });
  },
});

export const { addUser, updateUser, toggleLike, clearUsersError } = userSlice.actions;
export default userSlice.reducer;
