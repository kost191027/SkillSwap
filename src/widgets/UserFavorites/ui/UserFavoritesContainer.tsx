import { useEffect, useState, useMemo } from 'react';
// import { getUsers } from '../../../api';
import type { User } from '../../../api/types';
import { useAppDispatch, useAppSelector } from '../../../app/providers/store';
import { selectAllUsers, toggleLike } from '../../../entities/user/model';
import { selectCurrentUserId } from '../../../features/auth';
import UserFavorites from './UserFavorites';

export const UserFavoritesContainer = () => {
  //Нужно уточнить какой тип данных нам нужен
  const [favorites, setFavorites] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useAppDispatch();
  const currentUserId = useAppSelector(selectCurrentUserId);
  const allUsers = useAppSelector(selectAllUsers);

  //Определяем зависимость по которой будет ререндерится useEffect
  //Нам нужно, чтобы ререндер происходил только при изменении поля subcategoriesWantToLearn
  const subcategoriesDeps = useMemo(
    () => allUsers.map((u) => `${u.id}:${u.subcategoriesWantToLearn?.map((s) => s.id).join(',')}`),
    [allUsers]
  );

  useEffect(() => {
    const loadFavorites = () => {
      try {
        //Нужно переделать на загрузку из слайса
        //const allUsers = await getUsers();

        // Берет ID избранных из localStorage
        const storedIds = localStorage.getItem('favorites_ids');
        const favoriteIds: number[] = storedIds ? JSON.parse(storedIds) : [];

        // Если там ничего нет, добавляет демо-данные для визуальной проверки
        // if (favoriteIds.length === 0) {
        //   const demoIds = [1, 2];
        //   localStorage.setItem('favorites_ids', JSON.stringify(demoIds));
        //   favoriteIds.push(...demoIds);
        // }

        const filteredUsers = allUsers.filter((user) => favoriteIds.includes(user.id));
        setFavorites(filteredUsers);
      } catch (error) {
        console.error('Failed to load favorites:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadFavorites();
  }, [subcategoriesDeps, allUsers]);

  const handleRemove = (id: number) => {
    // Мгновенное обновление UI
    setFavorites((prev) => prev.filter((user) => user.id !== id));
    if (currentUserId) {
      dispatch(toggleLike({ currentUserId, targetUserId: id }));
    }

    // Синхронизация с localStorage
    // const storedIds = localStorage.getItem('favorites_ids');
    // if (storedIds) {
    //   const ids: number[] = JSON.parse(storedIds);
    //   const newIds = ids.filter((favId) => favId !== id);
    //   localStorage.setItem('favorites_ids', JSON.stringify(newIds));
    // }
  };

  if (isLoading) {
    return <div>Загрузка избранного...</div>;
  }

  return <UserFavorites users={favorites} onRemove={handleRemove} />;
};

export default UserFavoritesContainer;
