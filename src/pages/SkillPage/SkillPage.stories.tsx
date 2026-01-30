import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { SkillPageUI } from './SkillPageUI';
import type { User } from '../../api/types';


// Моковые данные для Storybook (остаются без изменений)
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
  // ... остальные пользователи (как в исходном коде)
];

// Создаём фиктивное Redux-хранилище
const createMockStore = () => {
  return configureStore({
    reducer: {}, // Можно добавить редукторы, если нужно
    preloadedState: {}, // Или заполнить начальное состояние
  });
};

const meta: Meta<typeof SkillPageUI> = {
  title: 'Pages/SkillPage/SkillPageUI',
  component: SkillPageUI,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Provider store={createMockStore()}>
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
        </Provider>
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
