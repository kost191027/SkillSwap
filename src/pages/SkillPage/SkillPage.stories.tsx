import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { SkillPageUI } from './SkillPageUI';
import type { User } from '../../api/types';

// Моковые данные для Storybook
const mockSkill = {
  id: 1,
  name: 'Игра на барабанах',
  description: 'Научу основам техники и игре любимых ритмов',
  subcategoryId: 25,
  category: 'Творчество и искусство',
  subcategory: 'Музыка и звук',
  userId: 1,
  images: [],
};

const mockSkillOwner = {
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

const meta: Meta<typeof SkillPageUI> = {
  title: 'Pages/SkillPage/SkillPageUI',
  component: SkillPageUI,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div
          style={{
            backgroundColor: '#f5f5f5',
            minHeight: '100vh',
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SkillPageUI>;

export const Default: Story = {
  name: 'Страница навыка',
  args: {
    skill: mockSkill,
    skillOwner: mockSkillOwner,
    similarUsers: mockSimilarUsers,
    isLoading: false,
    error: false,
    onLikeClick: () => console.log('Like clicked'),
    onShareClick: () => console.log('Share clicked'),
    onMoreDetailsClick: () => console.log('More details clicked'),
    onMoreOptionsClick: () => console.log('More options clicked'),
    onUserClick: () => console.log('User clicked'),
  },
};
