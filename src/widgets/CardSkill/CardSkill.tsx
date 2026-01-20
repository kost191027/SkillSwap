import styles from './CardSkill.module.scss';
import type React from 'react';
import { Icon } from '../../shared/ui/icons';
import { Tag } from '../../shared/ui/tag';
import { Button } from '../../shared/ui/button';
import { Text } from '../../shared/ui/text';
import { use } from 'react';
interface CardSkillProps {
  user: {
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
  };
  isLiked?: boolean;
  likesCount?: number;
  onLikeClick?: () => void;
  onDetailClick?: () => void;
}

export const CardSkill: React.FC<CardSkillProps> = ({
  user,
  isLiked = false,
  likesCount = 0,
  onLikeClick,
  onDetailClick,
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <img src={user.avatarUrl} alt={user.name} className={styles.userAvatar} />
        <div className={styles.userInfo}>
          <button
            onClick={onLikeClick}
            type='button'
            className={`${styles.likeButton} ${isLiked ? styles.liked : ''}`}
          >
            <Icon name='like' />
            {likesCount > 0 && <span className={styles.likeCount}>{likesCount}</span>}
          </button>
          <Text variant='h2' children={user.name} className={styles.userText} />
          <Text
            variant='body'
            children={`${user.location}, ${user.age}`}
            className={styles.userText}
          />
        </div>
      </div>
      <div className={styles.userSkillsInfo}>
        <div className={styles.userSkillsInfoSection}>
          <Text variant='h2' className={styles.userText}>
            Может научить:
          </Text>
          <div className={styles.userSkills}>
            <Tag type={'home'} children={user.skillCanTeach.name} />
          </div>
        </div>
        <div className={styles.userSkillsInfoSection}>
          <Text variant='h2' className={styles.userText}>
            Хочет научиться:
          </Text>
          <div className={styles.userSkills}>
            {user.subcategoriesWantToLearn.slice(0, 2).map((skill) => (
              <Tag key={skill.id} type='home' children={skill.name} />
            ))}
            {user.subcategoriesWantToLearn.length > 2 && (
              <Tag type='home' children={`+${user.subcategoriesWantToLearn.length - 2}`} />
            )}
          </div>
        </div>
      </div>

      <Button variant={'primary'} onClick={onDetailClick} children='Подробнее' size='full' />
    </div>
  );
};
