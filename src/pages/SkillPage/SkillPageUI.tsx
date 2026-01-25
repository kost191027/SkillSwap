import React from 'react';
import { Header } from '../../widgets/Header';
import { CardSkill } from '../../widgets/CardSkill/CardSkill';
import SkillDescription from '../../widgets/SkillDescription/SkillDescription';
import UsersList from '../../widgets/UsersList/UsersList';
import Footer from '../../widgets/Footer/Footer';
import type { User, Skill } from '../../api/types';
import styles from './SkillPage.module.scss';

export interface SkillPageUIProps {
  skill: Skill | null;
  skillOwner: User | null;
  similarUsers: User[];
  isLoading: boolean;
  error: boolean;

  onLikeClick: (skillId: number) => void;
  onShareClick: (skillId: number) => void;
  onMoreDetailsClick: (skillId: number) => void;
  onMoreOptionsClick: (skillId: number) => void;
  onUserClick: (userId: number) => void;
}

export const SkillPageUI: React.FC<SkillPageUIProps> = ({
  skill,
  skillOwner,
  similarUsers,
  isLoading,
  error,

  onLikeClick,
  onShareClick,
  onMoreDetailsClick,
  onMoreOptionsClick,
  onUserClick,
}) => {
  if (isLoading) {
    return <div className={styles.loading}>Загрузка...</div>;
  }

  if (error || !skill || !skillOwner) {
    return <div className={styles.error}>Навык не найден</div>;
  }

  return (
    <div className={styles.page}>
      {/* 1. Шапка */}
      <Header isAuth={true} showSearch={true} />

      <main className={styles.mainContent}>
        {/* 2. Блок с двумя компонентами в ряд */}
        <div className={styles.skillSection}>
          {/* Карточка пользователя в detailed варианте */}
          <div className={styles.userCardContainer}>
            <CardSkill
              user={{
                ...skillOwner,
                location: skillOwner.location.name,
              }}
              variant='detailed'
            />
          </div>

          {/* Компонент с описанием навыка */}
          <div className={styles.skillDescriptionContainer}>
            <SkillDescription
              skill={{
                ...skill,
                category: 'Творчество и искусство',
                subcategory: 'Музыка и звук',
                userId: skillOwner.id,
                images: skillOwner.images,
              }}
              isLiked={false}
              onLike={onLikeClick}
              onShare={onShareClick}
              onMoreDetails={onMoreDetailsClick}
              onMoreOptions={onMoreOptionsClick}
              isOwner={false}
              requestSent={false}
            />
          </div>
        </div>

        {/* 3. UserList в варианте "Похожие предложения" */}
        <div className={styles.similarSection}>
          <UsersList
            title='Похожие предложения'
            mode='likes'
            users={similarUsers.map((user) => ({
              id: user.id,
              avatarUrl: user.avatarUrl,
              name: user.name,
              location: typeof user.location === 'string' ? user.location : user.location.name,
              age: user.age,
              greeting: user.greeting || user.about,
              skillCanTeach: {
                id: user.skillCanTeach.id,
                name: user.skillCanTeach.name,
              },
              subcategoriesWantToLearn: user.subcategoriesWantToLearn.map((subcat) => ({
                id: subcat.id,
                name: subcat.name,
              })),
            }))}
            onUserClick={onUserClick}
          />
        </div>
      </main>

      {/* 4. Footer */}
      <Footer />
    </div>
  );
};
