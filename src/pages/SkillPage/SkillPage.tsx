// src/pages/SkillPage.tsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Header } from '../../widgets/Header';
import { CardSkill } from '../../widgets/CardSkill/CardSkill';
import SkillDescription from '../../widgets/SkillDescription/SkillDescription';
import UsersList from '../../widgets/UsersList/UsersList';
import Footer from '../../widgets/Footer/Footer';
import type { User, Skill } from '../../api/types';
import styles from './SkillPage.module.scss';

const SkillPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [skill, setSkill] = useState<Skill | null>(null);
  const [skillOwner, setSkillOwner] = useState<User | null>(null);
  const [similarUsers, setSimilarUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Мокаем данные для демонстрации
  useEffect(() => {
    // В реальном приложении здесь был бы запрос к API
    const mockSkill: Skill = {
      id: Number(id) || 1,
      name: 'Игра на барабанах',
      description:
        'Привет! Я играю на барабанах уже больше 10 лет — от репетиций в гараже до выступлений на сцене с живыми группами. Научу основам техники (и как не отбить себе пальцы), играть любимые ритмы и разбирать песни, импровизировать и звучать уверенно даже без партитуры.',
      category: 'Творчество и искусство',
      subcategory: 'Музыка и звук',
      categoryId: 3,
      subcategoryId: 25,
      userId: 1,
    };

    const mockSkillOwner: User = {
      id: 1,
      avatarUrl: 'https://i.pravatar.cc/150?img=5',
      name: 'Иван',
      location: 'Санкт-Петербург',
      age: '34 года',
      gender: 'male',
      greeting: 'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое',
      skillCanTeach: {
        id: 1,
        name: 'Английский язык',
        description: 'Преподаю английский для начинающих и продолжающих',
      },
      images: [
        'https://placehold.co/324x324/4A90E2/FFFFFF?text=1',
        'https://placehold.co/324x324/50C878/FFFFFF?text=2',
        'https://placehold.co/324x324/FF6F61/FFFFFF?text=3',
      ],
      subcategoriesWantToLearn: [
        { id: 30, name: 'Тайм менеджмент' },
        { id: 36, name: 'Медитация' },
      ],
    };

    const mockSimilarUsers: User[] = [
      {
        id: 2,
        avatarUrl: 'https://i.pravatar.cc/150?img=1',
        name: 'Илона',
        location: 'Екатеринбург',
        age: '33 года',
        gender: 'female',
        skillCanTeach: {
          id: 1,
          name: 'Английский язык',
          description: 'Преподаю английский для начинающих и продолжающих',
        },
        images: [],
        subcategoriesWantToLearn: [
          { id: 30, name: 'Тайм менеджмент' },
          { id: 36, name: 'Медитация' },
        ],
        greeting: '',
      },
      {
        id: 3,
        avatarUrl: 'https://i.pravatar.cc/150?img=2',
        name: 'Михаил',
        location: 'Новосибирск',
        age: '29 лет',
        gender: 'male',
        skillCanTeach: {
          id: 1,
          name: 'Английский язык',
          description: 'Преподаю английский для начинающих и продолжающих',
        },
        images: [],
        subcategoriesWantToLearn: [
          { id: 30, name: 'Тайм менеджмент' },
          { id: 36, name: 'Медитация' },
        ],
        greeting: '',
      },
      {
        id: 4,
        avatarUrl: 'https://i.pravatar.cc/150?img=3',
        name: 'Мария',
        location: 'Краснодар',
        age: '21 год',
        gender: 'female',
        skillCanTeach: {
          id: 1,
          name: 'Английский язык',
          description: 'Преподаю английский для начинающих и продолжающих',
        },
        images: [],
        subcategoriesWantToLearn: [
          { id: 30, name: 'Тайм менеджмент' },
          { id: 36, name: 'Медитация' },
        ],
        greeting: '',
      },
      {
        id: 5,
        avatarUrl: 'https://i.pravatar.cc/150?img=4',
        name: 'Виктория',
        location: 'Кемерово',
        age: '30 лет',
        gender: 'female',
        skillCanTeach: {
          id: 1,
          name: 'Английский язык',
          description: 'Преподаю английский для начинающих и продолжающих',
        },
        images: [],
        subcategoriesWantToLearn: [
          { id: 30, name: 'Тайм менеджмент' },
          { id: 36, name: 'Медитация' },
        ],
        greeting: '',
      },
    ];

    setTimeout(() => {
      setSkill(mockSkill);
      setSkillOwner(mockSkillOwner);
      setSimilarUsers(mockSimilarUsers);
      setIsLoading(false);
    }, 300);
  }, [id]);

  const handleLikeClick = (skillId: number) => {
    console.log('Лайк для навыка:', skillId);
    // Здесь будет логика для лайка навыка
  };

  const handleShareClick = (skillId: number) => {
    console.log('Поделиться навыком:', skillId);
    // Здесь будет логика для шаринга
  };

  const handleMoreDetailsClick = (skillId: number) => {
    console.log('Подробнее о навыке:', skillId);
    // Здесь будет навигация или открытие модального окна
  };

  const handleMoreOptionsClick = (skillId: number) => {
    console.log('Дополнительные опции для:', skillId);
    // Здесь будет логика для дополнительных опций
  };

  const handleUserClick = (userId: number) => {
    console.log('Переход к пользователю:', userId);
    // Здесь будет навигация к странице пользователя
  };

  if (isLoading) {
    return <div className={styles.loading}>Загрузка...</div>;
  }

  if (!skill || !skillOwner) {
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
            <CardSkill user={skillOwner} variant='detailed' />
          </div>

          {/* Компонент с описанием навыка */}
          <div className={styles.skillDescriptionContainer}>
            <SkillDescription
              skill={{
                ...skill,
                images: skillOwner.images || [],
                userId: skillOwner.id,
              }}
              isLiked={false}
              onLike={handleLikeClick}
              onShare={handleShareClick}
              onMoreDetails={handleMoreDetailsClick}
              onMoreOptions={handleMoreOptionsClick}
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
            users={similarUsers}
            onUserClick={handleUserClick}
          />
        </div>
      </main>

      {/* 4. Footer */}
      <Footer />
    </div>
  );
};

export default SkillPage;
