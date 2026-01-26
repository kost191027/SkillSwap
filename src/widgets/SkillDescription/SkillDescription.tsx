// import { Like } from '../../shared/ui/icons/svg';
// import { Share } from '../../shared/ui/icons/svg';
// import { MoreSquare } from '../../shared/ui/icons/svg';
import { Button } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icons';
import ImageSlider from '../../shared/ui/ImageSlider/ImageSlider';
import styles from './SkillDescription.module.scss';

export interface SkillType {
  name: string;
  id: number;
  description: string;
  category: string;
  subcategory: string;
  images?: string[];
  userId: number;
}

export interface SkillDescriptionProps {
  skill: SkillType;
  isLiked: boolean;
  onLike: (skillId: number) => void;
  onShare: (skillId: number) => void;
  onMoreDetails: (skillId: number) => void;
  onMoreOptions?: (skillId: number) => void;
  isOwner?: boolean;
  requestSent?: boolean;
}

function SkillDescription({
  skill,
  isLiked,
  onLike,
  onShare,
  onMoreDetails,
  onMoreOptions,
  isOwner = false,
  requestSent = false,
}: SkillDescriptionProps) {
  const imageUrls = skill.images || [];

  return (
    <div className={styles.skillCard}>
      <div className={styles.buttonBlock}>
        <button
          type='button'
          className={styles.likeButton}
          onClick={() => onLike(skill.id)}
          aria-label={isLiked ? 'Убрать из избранного' : 'Добавить в избранное'}
        >
          {/*<Like className={`${styles.likeIcon} ${isLiked ? styles.likeIconActive : ''}`} />*/}
          <Icon name='like' className={`${isLiked ? styles.iconActive : ''}`} isFilled={isLiked} />
        </button>

        <button
          type='button'
          className={styles.shareButton}
          onClick={() => onShare(skill.id)}
          aria-label='Поделиться навыком'
        >
          {/*<Share className={styles.shareIcon} />*/}
          <Icon name='share' />
        </button>

        <button
          type='button'
          className={styles.moreButton}
          onClick={() => onMoreOptions?.(skill.id)}
          aria-label='Дополнительные опции'
        >
          {/*<MoreSquare className={styles.moreIcon} />*/}
          <Icon name='moreSquare' />
        </button>
      </div>

      <div className={styles.descriptionBlock}>
        <div className={styles.descriptionWrapper}>
          <div className={styles.skillDescription}>
            <h2 className={styles.skillName}>{skill.name}</h2>
            <div className={styles.metaInfo}>
              <span className={styles.category}>{skill.category}</span>
              <span className={styles.divider}> / </span>
              <span className={styles.subcategory}>{skill.subcategory}</span>
            </div>
            <p className={styles.description}>{skill.description}</p>
          </div>

          {!isOwner && (
            <div className={styles.buttonContainer}>
              <Button
                disabled={requestSent}
                onClick={() => onMoreDetails(skill.id)}
                variant={requestSent ? 'secondary' : 'primary'}
                hasIcon={!!requestSent}
                iconPosition='left'
                iconName='clock'
                children={requestSent ? 'Обмен предложен' : 'Предложить обмен'}
                size='full'
                className={styles.exchangeButton}
              />
            </div>
          )}
        </div>

        {imageUrls.length > 0 && <ImageSlider images={imageUrls} />}
      </div>
    </div>
  );
}

export default SkillDescription;
