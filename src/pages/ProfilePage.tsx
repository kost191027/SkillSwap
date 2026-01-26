import React, { useCallback, useEffect, useState } from 'react';
import { ProfilePageUI } from './ProfilePage/ProfilePageUI';
import { getUsers } from '../api';
import type { User } from '../api/types';

const headerOnSearchChange = () => {};
const headerOnCompactActionClick = () => {};
const headerOnLogout = () => {};

const ProfilePage = () => {
  const [userData, setUserData] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const users = await getUsers();
      if (users && users.length > 0) {
        setUserData(users[0]);
      } else {
        setError('Пользователь не найден');
      }
    } catch (error) {
      console.error('Failed to fetch users', error);
      setError('Не удалось загрузить данные профиля');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <ProfilePageUI
      headerOnSearchChange={headerOnSearchChange}
      headerOnCompactActionClick={headerOnCompactActionClick}
      headerOnLogout={headerOnLogout}
      userData={userData}
      isLoading={isLoading}
      error={error}
    />
  );
};

export default ProfilePage;
