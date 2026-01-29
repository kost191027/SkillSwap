import React from 'react';
// import { CardSkill } from '../../CardSkill/CardSkill';
import UsersList from '../../UsersList';
import type { User } from '../../../api/types';
import { Button } from '../../../shared/ui/button';
import styles from './UserFavorites.module.scss';

interface UserFavoritesProps {
  users: User[];
  onRemove: (id: number) => void;
}

const UserFavorites: React.FC<UserFavoritesProps> = ({ users, onRemove }) => {
  if (users.length === 0) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          padding: '40px',
          textAlign: 'center',
        }}
      >
        <p>
          Вы пока не добавили ни одного пользователя в Избранное. Перейдите в каталог навыков, чтобы
          отметить понравившиеся навыки.
        </p>
        <div style={{ width: '200px' }}>
          <Button variant='primary' size='full' onClick={() => (window.location.href = '/')}>
            Перейти в каталог
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.favorites}>
      <UsersList
        title='Избранное'
        mode='recommended'
        users={users}
        onLikeClick={onRemove}
        //onUserClick={handleUserClick}
      />
      {/* {users.map((user) => (
        <CardSkill
          key={user.id}
          user={user}
          isLiked={true}
          onLikeClick={() => onRemove(user.id)}
          variant='compact'
          onDetailClick={() => {}}
        />
      ))} */}
    </div>
  );
};

export default UserFavorites;
