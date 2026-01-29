import type { RootState } from '../../../app/providers/store';
import type { User } from '../../../api/types';

export const selectAllUsers = (state: RootState) => state.users.users;

export const selectUserById = (state: RootState, userId: number) =>
  state.users.users.find((u) => u.id === userId) ?? null;

export const selectUsersLoading = (state: RootState) => state.users.isLoading;
export const selectUsersError = (state: RootState) => state.users.error;
export const selectLikedUserIdsById =
  (userId: number) =>
  (state: RootState): number[] =>
    state.users.users.find((u) => u.id === userId)?.likedUserIds ?? [];

const attachEmail = (state: RootState, user: User): User => {
  if (user.email) return user;

  const entry = Object.values(state.users.credentialsByEmail).find((c) => c.id === user.id);
  if (!entry?.email) return user;

  return { ...user, email: entry.email };
};

export const selectCurrentUser = (state: RootState) => {
  const id = state.auth.currentUserId;
  if (!id) return null;

  const fromUsers = state.users.users.find((u) => u.id === id) ?? null;
  if (!fromUsers) return null;

  return attachEmail(state, fromUsers);
};
