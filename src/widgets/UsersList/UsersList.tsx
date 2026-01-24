import type { JSX } from 'react';
import { CardSkill } from '../CardSkill/CardSkill';
import styles from './UsersList.module.scss';
import { Button } from '../../shared/ui/button/';

type Mode = 'all' | 'likes' | 'popular' | 'created' | 'recommended';

interface User {
  id: number;
  avatarUrl: string;
  name: string;
  location: string;
  age: string;
  greeting: string;
  skillCanTeach: {
    id: number;
    name: string;
  };
  subcategoriesWantToLearn: Array<{
    id: number;
    name: string;
  }>;
}

interface Props {
  title: string;
  mode: Mode;
  users: User[];
  onUserClick?: (userId: number) => void;
  onLikeClick?: (userId: number) => void;
}

export default function UsersList({
  title,
  mode,
  users,
  onUserClick,
  onLikeClick,
}: Props): JSX.Element {
  const config = {
    all: {
      actionLabel: 'Сначала новые',
      limit: 3, // 3 карточки
      showButton: true, // с кнопкой
    },
    likes: {
      actionLabel: undefined,
      limit: 4, // 4 карточки
      showButton: false, // с кнопкой
    },
    popular: {
      actionLabel: 'Смотреть все',
      limit: 3, // 3 карточки
      showButton: true, // с кнопкой
    },
    created: {
      actionLabel: 'Смотреть все',
      limit: 3, // 3 карточки
      showButton: true, // с кнопкой
    },
    recommended: {
      actionLabel: undefined,
      limit: 3, // 3 карточки
      showButton: false, // БЕЗ кнопки
    },
  } as const;

  const { actionLabel, limit } = config[mode];

  const visibleUsers = limit ? users.slice(0, limit) : users;

  const handleActionClick = () => {
    console.log(`Action click: ${mode}`);
    // сюда позже можно повесить навигацию или сортировку
  };

  const isSortMode = mode === 'all';
  const showActionButton = mode === 'likes' || mode === 'created' || mode === 'all' || mode === 'popular';

  const handleCardClick = (userId: number) => {
    if (onUserClick) {
      onUserClick(userId);
    }
  };

  const handleLikeClick = (userId: number) => {
    if (onLikeClick) {
      onLikeClick(userId);
    }
  };

  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <h2 className={styles.title}>
          {title}
          {isSortMode && `: ${visibleUsers.length}`}
        </h2>

        <div className={styles.actionsWrapper}>
          {showActionButton && actionLabel && (
            <div className={styles.actionWrapper}>
              <Button
                variant='tertiary'
                onClick={handleActionClick}
                hasIcon
                iconName={isSortMode ? 'sort' : 'chevronRight'}
                iconPosition={isSortMode ? 'left' : 'right'}
                className={styles.hideTextMobile}
              >
                {actionLabel}
              </Button>
            </div>
          )}
        </div>
      </header>

      <div className={styles.cardsGrid}>
        {visibleUsers.map((user) => (
          <CardSkill
            key={user.id}
            user={user}
            variant='compact'
            isLiked={false}
            onDetailClick={() => handleCardClick(user.id)}
            onLikeClick={() => handleLikeClick(user.id)}
          />
        ))}
      </div>
    </section>
  );
}
