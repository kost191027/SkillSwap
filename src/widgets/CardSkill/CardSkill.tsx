import styles from './CardSkill.module.scss';
import type React from 'react';
import { Icon } from '../../shared/ui/icons';
import { Tag } from '../../shared/ui/tag';
import { Button } from '../../shared/ui/button';
import { Text } from '../../shared/ui/text';
import type { City } from '../../api/types';
import Avatar from '../../shared/ui/avatar/Avatar';
import avatarPlaceholder from '/src/shared/assets/user-circle.png';

interface CardSkillProps {
  user: {
    id: number;
    avatarUrl: string;
    name: string;
    location: City | string;
    age: string;
    greeting: string;
    description?: string;
    skillCanTeach: {
      id: number;
      name: string;
    };
    subcategoriesWantToLearn: Array<{
      id: number;
      name: string;
    }>;
  };
  variant?: 'compact' | 'detailed';
  isLiked?: boolean;
  likesCount?: number;
  onLikeClick?: () => void;
  onDetailClick?: () => void;
}

export const CardSkill: React.FC<CardSkillProps> = ({
  user,
  variant = 'compact',
  isLiked = false,
  likesCount = 0,
  onLikeClick,
  onDetailClick,
}) => {
  const isCompact = variant === 'compact';

  const cardClass = isCompact
    ? `${styles.card} ${styles.cardCompact}`
    : `${styles.card} ${styles.cardDetailed}`;

  return (
    <div className={cardClass}>
      <div className={styles.cardHeader}>
        <Avatar
          src={user.avatarUrl}
          fallbackSrc={avatarPlaceholder}
          alt={user.name}
          className={styles.userAvatar}
          loading="lazy"
          decoding="async"
        />
        <div className={styles.userInfo}>
          {isCompact && onLikeClick && (
            <button
              onClick={onLikeClick}
              type='button'
              className={`${styles.likeButton} ${isLiked ? styles.iconActive : ''}`}
            >
              <Icon name='like' />
              <span className={styles.likeCount}>{likesCount}</span>
            </button>
          )}

          <Text variant='h3' children={user.name} className={styles.userText} />
          <Text
            variant='caption'
            children={`${typeof user.location === 'string' ? user.location : user.location.name}, ${user.age}`}
            className={styles.userText}
          />
        </div>
      </div>

      {!isCompact && user.greeting && (
        <Text variant='body' children={user.greeting} className={styles.userDescription} />
      )}

      <div className={styles.userSkillsInfo}>
        <div className={styles.userSkillsInfoSection}>
          <Text variant='h4' className={styles.userText}>
            {isCompact ? 'Может научить:' : 'Может научить'}
          </Text>
          <div className={styles.userSkills}>
            <Tag type={'home'} children={user.skillCanTeach.name} />
          </div>
        </div>

        <div className={styles.userSkillsInfoSection}>
          <Text variant='h4' className={styles.userText}>
            {isCompact ? 'Хочет научиться:' : 'Хочет научиться'}
          </Text>
          <div className={styles.userSkills}>
            {user.subcategoriesWantToLearn.slice(0, 1).map((skill) => (
              <Tag key={skill.id} type='home' children={skill.name} />
            ))}
            {user.subcategoriesWantToLearn.length > 2 && (
              <Tag type='home' children={`+${user.subcategoriesWantToLearn.length - 2}`} />
            )}
          </div>
        </div>
      </div>

      <div className={styles.buttonContainer}>
        {isCompact && onDetailClick && (
          <Button
            onClick={onDetailClick}
            variant={'primary'}
            children='Подробнее'
            size='full'
            className={styles.detailedButton}
          />
        )}
      </div>
    </div>
  );
};
