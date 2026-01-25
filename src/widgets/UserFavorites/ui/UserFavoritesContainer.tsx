import { useEffect, useState } from 'react';
import { getUsers } from '../../../api';
import type { User } from '../../../api/types';
import UserFavorites from './UserFavorites';


export const UserFavoritesContainer = () => {
    const [favorites, setFavorites] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadFavorites = async () => {
            try {
                const allUsers = await getUsers();

                // Берет ID избранных из localStorage
                const storedIds = localStorage.getItem('favorites_ids');
                const favoriteIds: number[] = storedIds ? JSON.parse(storedIds) : [];

                // Если там ничего нет, добавляет демо-данные для визуальной проверки
                if (favoriteIds.length === 0) {
                    const demoIds = [1, 2];
                    localStorage.setItem('favorites_ids', JSON.stringify(demoIds));
                    favoriteIds.push(...demoIds);
                }

                const filteredUsers = allUsers.filter(user => favoriteIds.includes(user.id));
                setFavorites(filteredUsers);
            } catch (error) {
                console.error('Failed to load favorites:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadFavorites();
    }, []);

    const handleRemove = (id: number) => {
        // Мгновенное обновление UI
        setFavorites(prev => prev.filter(user => user.id !== id));

        // Синхронизация с localStorage
        const storedIds = localStorage.getItem('favorites_ids');
        if (storedIds) {
            const ids: number[] = JSON.parse(storedIds);
            const newIds = ids.filter(favId => favId !== id);
            localStorage.setItem('favorites_ids', JSON.stringify(newIds));
        }
    };

    if (isLoading) {
        return <div>Загрузка избранного...</div>;
    }

    return <UserFavorites users={favorites} onRemove={handleRemove} />;
};
