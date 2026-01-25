import { useState, type JSX } from 'react';
import { CardSkill } from '../CardSkill/CardSkill';
import styles from './UsersList.module.scss';
import { Button } from '../../shared/ui/button/';
import { Icon } from '../../shared/ui/icons';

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
      showButton: false, // БЕЗ кнопки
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

  // Состояние для текущей позиции карусели
  const [currentPosition, setCurrentPosition] = useState(0);

  // Определяем, нужна ли карусель (только для режима 'likes' с 4 карточками)
  const isCarouselMode = mode === 'likes';

  // Вычисляем видимые карточки для карусели
  const getVisibleUsers = () => {
    if (!isCarouselMode || users.length <= limit) {
      return users.slice(0, limit);
    }

    // Для карусели показываем только 'limit' карточек начиная с currentPosition
    const visible = [];
    for (let i = 0; i < limit; i++) {
      const index = (currentPosition + i) % users.length;
      visible.push(users[index]);
    }
    return visible;
  };

  const visibleUsers = getVisibleUsers();

  // Функции навигации
  const handleNext = () => {
    if (isCarouselMode && users.length > limit) {
      setCurrentPosition((prev: number) => (prev + 1) % users.length);
    }
  };

  const handlePrev = () => {
    if (isCarouselMode && users.length > limit) {
      setCurrentPosition((prev: number) => (prev - 1 + users.length) % users.length);
    }
  };

  // Проверяем, нужно ли показывать кнопки навигации
  const shouldShowNavigation = isCarouselMode && users.length > limit;
  const isFirstCardActive = currentPosition === 0;
  const isLastCardActive =
    (currentPosition + limit) % users.length === 0 || currentPosition + limit >= users.length;

  const handleActionClick = () => {
    console.log(`Action click: ${mode}`);
    // сюда позже можно повесить навигацию или сортировку
  };

  const isSortMode = mode === 'all';
  const showActionButton =
    mode === 'likes' || mode === 'created' || mode === 'all' || mode === 'popular';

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
        {visibleUsers.map((user, index) => (
          <div key={user.id} className={styles.cardWrapper} style={{ position: 'relative' }}>
            <CardSkill
              user={user}
              variant='compact'
              isLiked={false}
              onDetailClick={() => handleCardClick(user.id)}
              onLikeClick={() => handleLikeClick(user.id)}
            />

            {shouldShowNavigation && index === 0 && !isFirstCardActive && (
              <button
                className={`${styles.navButton} ${styles.navButtonLeft}`}
                onClick={handlePrev}
                aria-label='Предыдущие карточки'
              >
                <Icon name='chevronRight' style={{ transform: 'rotate(180deg)' }} />
              </button>
            )}

            {shouldShowNavigation && index === limit - 1 && !isLastCardActive && (
              <button
                className={`${styles.navButton} ${styles.navButtonRight}`}
                onClick={handleNext}
                aria-label='Следующие карточки'
              >
                <Icon name='chevronRight' />
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
