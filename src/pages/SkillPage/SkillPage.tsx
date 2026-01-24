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
      subcategoryId: 25,
    };

    const mockSkillOwner: User = {
      id: 1,
      avatarUrl: 'https://i.pravatar.cc/150?img=1',
      name: 'Иван',
      location: { id: 1, name: 'Санкт-Петербург' },
      dateOfBirth: '1990-01-01',
      age: '34 года',
      gender: 'male',
      about: 'Опытный барабанщик с 10-летним стажем',
      greeting: 'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое',
      liked: 42,
      skillCanTeach: {
        id: 1,
        name: 'Игра на барабанах',
        description: 'Научу основам техники и игре любимых ритмов',
        subcategoryId: 25,
      },
      images: [
        'https://placehold.co/324x324/4A90E2/FFFFFF?text=1',
        'https://placehold.co/324x324/50C878/FFFFFF?text=2',
        'https://placehold.co/324x324/FF6F61/FFFFFF?text=3',
      ],
      subcategoriesWantToLearn: [
        {
          id: 30,
          name: 'Тайм менеджмент',
          categoryId: 5,
        },
        {
          id: 36,
          name: 'Медитация',
          categoryId: 6,
        },
      ],
    };

    const mockSimilarUsers: User[] = [
      {
        id: 2,
        avatarUrl: 'https://i.pravatar.cc/150?img=5',
        name: 'Илона',
        location: { id: 2, name: 'Екатеринбург' },
        dateOfBirth: '1991-02-15',
        age: '33 года',
        gender: 'female',
        about: 'Увлекаюсь музыкой и преподаванием',
        greeting: '',
        liked: 28,
        skillCanTeach: {
          id: 2,
          name: 'Английский язык',
          description: 'Преподаю английский для начинающих и продолжающих',
          subcategoryId: 15,
        },
        images: [],
        subcategoriesWantToLearn: [
          {
            id: 30,
            name: 'Тайм менеджмент',
            categoryId: 5,
          },
          {
            id: 36,
            name: 'Медитация',
            categoryId: 6,
          },
        ],
      },
      {
        id: 3,
        avatarUrl: 'https://i.pravatar.cc/150?img=2',
        name: 'Михаил',
        location: { id: 3, name: 'Новосибирск' },
        dateOfBirth: '1995-03-20',
        age: '29 лет',
        gender: 'male',
        about: 'Разработчик и музыкант',
        greeting: '',
        liked: 35,
        skillCanTeach: {
          id: 3,
          name: 'Гитара',
          description: 'Обучаю игре на гитаре для начинающих',
          subcategoryId: 26,
        },
        images: [],
        subcategoriesWantToLearn: [
          {
            id: 30,
            name: 'Тайм менеджмент',
            categoryId: 5,
          },
          {
            id: 36,
            name: 'Медитация',
            categoryId: 6,
          },
        ],
      },
      {
        id: 4,
        avatarUrl: 'https://i.pravatar.cc/150?img=3',
        name: 'Мария',
        location: { id: 4, name: 'Краснодар' },
        dateOfBirth: '2003-04-10',
        age: '21 год',
        gender: 'female',
        about: 'Студентка, увлекаюсь творчеством',
        greeting: '',
        liked: 19,
        skillCanTeach: {
          id: 4,
          name: 'Рисование',
          description: 'Преподаю основы рисования и живописи',
          subcategoryId: 12,
        },
        images: [],
        subcategoriesWantToLearn: [
          {
            id: 30,
            name: 'Тайм менеджмент',
            categoryId: 5,
          },
          {
            id: 36,
            name: 'Медитация',
            categoryId: 6,
          },
        ],
      },
      {
        id: 5,
        avatarUrl: 'https://i.pravatar.cc/150?img=4',
        name: 'Виктория',
        location: { id: 5, name: 'Кемерово' },
        dateOfBirth: '1994-05-25',
        age: '30 лет',
        gender: 'female',
        about: 'Люблю обучаться и обучать других',
        greeting: '',
        liked: 47,
        skillCanTeach: {
          id: 5,
          name: 'Фотография',
          description: 'Обучаю основам фотографии и композиции',
          subcategoryId: 13,
        },
        images: [],
        subcategoriesWantToLearn: [
          {
            id: 30,
            name: 'Тайм менеджмент',
            categoryId: 5,
          },
          {
            id: 36,
            name: 'Медитация',
            categoryId: 6,
          },
        ],
      },
      // ДОБАВИМ ЕЩЕ ПОЛЬЗОВАТЕЛЕЙ ДЛЯ КАРУСЕЛИ
      {
        id: 6,
        avatarUrl: 'https://i.pravatar.cc/150?img=6',
        name: 'Алексей',
        location: { id: 6, name: 'Москва' },
        dateOfBirth: '1988-06-15',
        age: '36 лет',
        gender: 'male',
        about: 'Профессиональный музыкант',
        greeting: '',
        liked: 52,
        skillCanTeach: {
          id: 6,
          name: 'Саксофон',
          description: 'Обучаю игре на саксофоне с нуля',
          subcategoryId: 27,
        },
        images: [],
        subcategoriesWantToLearn: [
          {
            id: 30,
            name: 'Тайм менеджмент',
            categoryId: 5,
          },
          {
            id: 36,
            name: 'Медитация',
            categoryId: 6,
          },
        ],
      },
      {
        id: 7,
        avatarUrl: 'https://i.pravatar.cc/150?img=7',
        name: 'Елена',
        location: { id: 7, name: 'Сочи' },
        dateOfBirth: '1992-07-20',
        age: '32 года',
        gender: 'female',
        about: 'Вокалистка и педагог',
        greeting: '',
        liked: 41,
        skillCanTeach: {
          id: 7,
          name: 'Вокал',
          description: 'Преподаю академический и эстрадный вокал',
          subcategoryId: 28,
        },
        images: [],
        subcategoriesWantToLearn: [
          {
            id: 30,
            name: 'Тайм менеджмент',
            categoryId: 5,
          },
          {
            id: 36,
            name: 'Медитация',
            categoryId: 6,
          },
        ],
      },
      {
        id: 8,
        avatarUrl: 'https://i.pravatar.cc/150?img=8',
        name: 'Денис',
        location: { id: 8, name: 'Владивосток' },
        dateOfBirth: '1996-08-05',
        age: '28 лет',
        gender: 'male',
        about: 'Самоучка, люблю делиться знаниями',
        greeting: '',
        liked: 33,
        skillCanTeach: {
          id: 8,
          name: 'Бас-гитара',
          description: 'Обучаю игре на бас-гитаре',
          subcategoryId: 29,
        },
        images: [],
        subcategoriesWantToLearn: [
          {
            id: 30,
            name: 'Тайм менеджмент',
            categoryId: 5,
          },
          {
            id: 36,
            name: 'Медитация',
            categoryId: 6,
          },
        ],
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
            <CardSkill
              user={{
                ...skillOwner,
                location: skillOwner.location.name, // Преобразуем City в string
              }}
              variant='detailed'
            />
          </div>

          {/* Компонент с описанием навыка */}
          <div className={styles.skillDescriptionContainer}>
            <SkillDescription
              skill={{
                ...skill,
                // Добавляем недостающие поля для SkillType
                category: 'Творчество и искусство',
                subcategory: 'Музыка и звук',
                userId: skillOwner.id,
                // Если SkillType ожидает images, добавляем их
                images: skillOwner.images,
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
