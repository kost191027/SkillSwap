import { useState, useEffect } from 'react';
import { MainPageView } from "./MainPage/MainPageView";
import { getUsers } from "../api"; // если есть API

const MainPage = () => {
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [users, setUsers] = useState({
    popularUsers: [],
    newUsers: [],
    recommendedUsers: []
  });

  useEffect(() => {
    // Логика загрузки данных
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    // Логика поиска
  };

  return (
    <MainPageView
      popularUsers={users.popularUsers}
      newUsers={users.newUsers}
      recommendedUsers={users.recommendedUsers}
      isAuth={true} // или из Redux/контекста
      searchValue={searchValue}
      onSearchChange={handleSearchChange}
      isLoading={isLoading}
      error={error}
    />
  );
};

export default MainPage;