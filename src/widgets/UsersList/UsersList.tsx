import type { JSX } from 'react';
import { CardSkill } from '../CardSkill/CardSkill';
import styles from './UsersList.module.scss';
import { Button } from '../../shared/ui/button/';

type Mode = 'all' | 'likes' | 'created' | 'recommended';

interface User {
  id: number;
  avatarUrl: string;
  name: string;
  location: string;
  age: string;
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
}

export default function UsersList({ title, mode, users }: Props): JSX.Element {
  const config = {
    all: {
      actionLabel: 'Сначала новые',
      limit: undefined, // показываем всё
    },
    likes: {
      actionLabel: 'Смотреть все',
      limit: 3,
    },
    created: {
      actionLabel: 'Смотреть все',
      limit: 3,
    },
    recommended: {
      actionLabel: undefined,
      limit: 21,
    },
  } as const;

  const { actionLabel, limit } = config[mode];

  const visibleUsers = limit ? users.slice(0, limit) : users;

  const handleActionClick = () => {
    console.log(`Action click: ${mode}`);
    // сюда позже можно повесить навигацию или сортировку
  };

  const isSortMode = mode === 'all';
  const showActionButton = mode === 'likes' || mode === 'created' || mode === 'all';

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
                variant='secondary'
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
          <CardSkill key={user.id} user={user} />
        ))}
      </div>
    </section>
  );
}
