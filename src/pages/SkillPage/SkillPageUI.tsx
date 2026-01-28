import React from 'react';
import { Header } from '../../widgets/Header';
import { CardSkill } from '../../widgets/CardSkill/CardSkill';
import SkillDescription from '../../widgets/SkillDescription/SkillDescription';
import UsersList from '../../widgets/UsersList/UsersList';
import Footer from '../../widgets/Footer/Footer';
import type { User, Skill } from '../../api/types';
import styles from './SkillPage.module.scss';

import type { UserWithSkill } from '../SkillPage';

export interface SkillPageUIProps {
  skill: Skill | null;
  // skillOwner: User | null;
  skillOwner: UserWithSkill | null;
  // similarUsers: User[];
  similarUsers: UserWithSkill[];
  isLoading: boolean;
  isLiked: boolean;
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
  isLiked,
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
  // console.log('skillOwner:', skillOwner);
  // console.log('skill:', skill);
  // console.log('error',error);
  // console.log('similarUsers:', similarUsers);
  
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
              key={skillOwner?.avatarUrl} // чтобы перерисовалась при смене пользователя
              user={{
                ...skillOwner,
                // location: skillOwner.location.name,
                location: skillOwner.location,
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
              isLiked={isLiked}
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
            //mode='likes'
            mode='likes' //'all' | 'likes' | 'popular' | 'created' | 'recommended'
            users={similarUsers.map((user) => ({
              id: user.id,
              avatarUrl: user.avatarUrl,
              name: user.name,
              //location: typeof user.location === 'string' ? user.location : user.location.name,
              location:
                typeof user.location === 'string'
                  ? { id: 0, name: user.location }
                  : user.location,
              // age: user.age,
              dateOfBirth: user.dateOfBirth, //getAgeFromBirthDate(user.dateOfBirth)
              gender: user.gender,
              about: user.about,
              greeting: user.greeting || user.about,
              skillCanTeach: user.skillCanTeach as Skill, 
              // skillCanTeach: {
              //   id: user.skillCanTeach.id,
              //   name: user.skillCanTeach.name,
              // },
              //skillCanTeach: user.skillCanTeach.id,
              subcategoriesWantToLearn: (user.subcategoriesWantToLearn ?? []).map((subcat) => ({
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
