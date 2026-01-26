import type React from 'react';
import { Header } from '../../widgets/Header';
import Footer from '../../widgets/Footer';
import FiltersPanel from '../../widgets/FiltersPanel';
import UsersList from '../../widgets/UsersList';
import styles from './MainPageView.module.scss';

export type User = {
  id: number;
  avatarUrl: string;
  name: string;
  location: string;
  age: string;
  greeting: string,
  skillCanTeach: {
    id: number;
    name: string;
  };
  subcategoriesWantToLearn: Array<{
    id: number;
    name: string;
  }>;
};

export type UserCardProps = {
  isLiked?: boolean;
  likesCount?: number;
  onLikeClick?: () => void;
  onDetailClick?: () => void;
};

interface MainPageViewProps {
  // для CardsList
  popularUsers: (User & UserCardProps)[];
  newUsers: (User & UserCardProps)[];
  recommendedUsers: (User & UserCardProps)[];

  //для Header
  isAuth?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;

  // состояния страницы
  isLoading?: boolean;
  error?: string;
}

export const MainPageView: React.FC<MainPageViewProps> = ({
  popularUsers = [],
  newUsers = [],
  recommendedUsers = [],
  isAuth = false,
  searchValue = '',
  onSearchChange,
  isLoading = false,
  error,
}) => {
  return (
    <div className={styles.page}>
      <Header
        isAuth={isAuth}
        searchValue={searchValue}
        onSearchChange={onSearchChange}
      />
      <div className={styles.mainContainer}>
        <aside className={styles.sidebar}>
          <FiltersPanel />
        </aside>

        <div className={styles.usersListContainer}>
          <div className={styles.usersList}>
          <UsersList title='Популярное' mode='likes' users={popularUsers}/>
          </div>
          <div className={styles.UsersList}>
          <UsersList title='Новое' mode='created' users={newUsers} />
          </div>
          <div className={styles.UsersList}>
          <UsersList title='Рекомендуем' mode='recommended' users={recommendedUsers} />
          </div>
          {/*<UsersList title='Точное совпадение' mode='likes' users={popularUsers} />*/}
          {/*<UsersList title='Новые идеи' mode='likes' users={popularUsers} />*/}
          {/*<UsersList title='Подходящие предложения' mode='likes' users={popularUsers} />*/}
        </div>
      </div>

      <Footer />
    </div>
  );
};
