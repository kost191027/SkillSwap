import type { RootState } from '../../../app/providers/store';

export const selectAllUsers = (state: RootState) => state.users.users;

export const selectUserById = (state: RootState, userId: number) =>
  state.users.users.find((u) => u.id === userId) ?? null;

// селекторы статуса загрузки
export const selectUsersLoading = (state: RootState) => state.users.isLoading;
export const selectUsersError = (state: RootState) => state.users.error;

export const selectCurrentUser = (state: RootState) => state.users.currentUser;

