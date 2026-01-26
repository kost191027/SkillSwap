import React, { useState, useEffect } from 'react';
import { Error404PageUI, type ErrorType } from './ErrorPage/Error404PageUI';

const Error404Page = () => {
  const [searchValue, setSearchValue] = useState('');
  const [errorType, setErrorType] = useState<ErrorType>(404);

  // В реальном приложении тип ошибки может определяться из пропсов или контекста
  useEffect(() => {
    // Например, можно определить тип ошибки из URL или Redux состояния
    const path = window.location.pathname;
    if (path.includes('500')) {
      setErrorType(500);
    } else {
      setErrorType(404);
    }
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    // Можно добавить логику поиска
    console.log('Search value:', value);
  };

  const handleRetry = () => {
    // Логика для кнопки "Сообщить об ошибке" или "Повторить попытку"
    console.log('Retry clicked');

    // Например, можно обновить страницу
    // window.location.reload();

    // Или вернуться на главную
    // window.location.href = '/';

    // Или показать форму обратной связи
    alert('Форма обратной связи будет здесь');
  };

  return (
    <Error404PageUI
      errorType={errorType}
      showHeader={true}
      showFooter={true}
      searchValue={searchValue}
      onSearchChange={handleSearchChange}
      onRetry={handleRetry}
    />
  );
};

export default Error404Page;
