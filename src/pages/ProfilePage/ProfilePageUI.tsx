import React from 'react';
import { Header } from '../../widgets/Header';
import { Profile } from '../../widgets/Profile';
import { Footer } from '../../widgets/Footer';
import type { User } from '../../api/types';

export interface ProfilePageUIProps {
  headerOnSearchChange: (value: string) => void;
  headerOnCompactActionClick: () => void;
  headerOnLogout: () => void;
  userData: User | null;
  isLoading?: boolean;
  error?: string | null;
}

export const ProfilePageUI: React.FC<ProfilePageUIProps> = ({
  headerOnSearchChange,
  headerOnCompactActionClick,
  headerOnLogout,
  userData,
  isLoading = false,
  error = null,
}) => {
  if (isLoading) {
    return (
      <>
        <Header
          isAuth
          showSearch
          showMenu
          pushToLeft
          compactActions={false}
          searchValue=''
          onSearchChange={headerOnSearchChange}
          onCompactActionClick={headerOnCompactActionClick}
          onLogout={headerOnLogout}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '400px',
          }}
        >
          Загрузка профиля...
        </div>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header
          isAuth
          showSearch
          showMenu
          pushToLeft
          compactActions={false}
          searchValue=''
          onSearchChange={headerOnSearchChange}
          onCompactActionClick={headerOnCompactActionClick}
          onLogout={headerOnLogout}
        />
        <div
          style={{
            color: 'red',
            padding: '40px',
            textAlign: 'center',
            fontSize: '18px',
          }}
        >
          Ошибка: {error}
        </div>
        <Footer />
      </>
    );
  }

  // Просто рендерим компоненты профиля - они сами управляют данными
  return (
    <>
      <Header
        isAuth
        showSearch
        showMenu
        pushToLeft
        compactActions={false}
        searchValue=''
        onSearchChange={headerOnSearchChange}
        onCompactActionClick={headerOnCompactActionClick}
        onLogout={headerOnLogout}
      />

      {/* Profile будет использовать Outlet для рендеринга дочерних компонентов */}
      <Profile userData={userData} />

      <Footer />
    </>
  );
};
