import type React from 'react';
import { Header } from '../../widgets/Header';
import Footer from '../../widgets/Footer';
import FiltersPanel from '../../widgets/FiltersPanel';
import UsersList from '../../widgets/UsersList';
import styles from './MainPageView.module.scss';
import type { User } from '../../api/types';
import type { FiltersValue } from './types';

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

  // ✅ режим "подходящие предложения"
  isMatchMode: boolean;
  matchUsers: (User & UserCardProps)[];

  // ✅ фильтры
  filters: FiltersValue;
  onFiltersChange: (v: FiltersValue) => void;

  // ✅ лайки
  onLikeClick?: (userId: number) => void;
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

  // ✅ обязательно добавить
  isMatchMode,
  matchUsers,
  filters,
  onFiltersChange,
  onLikeClick,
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
          <FiltersPanel value={filters} onChange={onFiltersChange} />
        </aside>

        <div className={styles.usersListContainer}>
          {/* можно показать loader/error здесь */}
          {isLoading && <div>Загрузка...</div>}
          {error && <div>{error}</div>}

          {isMatchMode ? (
            <div className={styles.usersList}>
              <UsersList
                title="Подходящие предложения"
                mode="all"
                users={matchUsers}
                onLikeClick={onLikeClick}
              />
            </div>
          ) : (
            <>
              <div className={styles.usersList}>
                <UsersList
                  title="Популярное"
                  mode="likes"
                  users={popularUsers}
                  onLikeClick={onLikeClick}
                />
              </div>

              <div className={styles.usersList}>
                <UsersList
                  title="Новое"
                  mode="created"
                  users={newUsers}
                  onLikeClick={onLikeClick}
                />
              </div>

              <div className={styles.usersList}>
                <UsersList
                  title="Рекомендуем"
                  mode="recommended"
                  users={recommendedUsers}
                  onLikeClick={onLikeClick}
                />
              </div>
              {/*<UsersList title='Точное совпадение' mode='likes' users={popularUsers} />*/}
              {/*<UsersList title='Новые идеи' mode='likes' users={popularUsers} />*/}
              {/*<UsersList title='Подходящие предложения' mode='likes' users={popularUsers} />*/}
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};
