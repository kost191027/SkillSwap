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
}

export const ProfilePageUI: React.FC<ProfilePageUIProps> = ({
  headerOnSearchChange,
  headerOnCompactActionClick,
  headerOnLogout,
  userData,
}) => {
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
      <Profile userData={userData} />
      <Footer />
    </>
  );
};
