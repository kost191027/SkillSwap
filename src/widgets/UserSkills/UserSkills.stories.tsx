import type { Meta, StoryObj, Decorator } from '@storybook/react';
import UserSkills from './UserSkills';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

// Импорты из вашего приложения
import { userSlice } from '../../entities/user/model/userSlice';
import type { User, City, Skill, Subcategory } from '../../api/types';

// Заглушки для отсутствующих данных
const UNKNOWN_CITY: City = { id: -1, name: 'Неизвестный город' };
const UNKNOWN_SKILL: Skill = {
  id: -1,
  subcategoryId: -1,
  name: 'Неизвестный навык',
  description: '',
};
const UNKNOWN_SUBCATEGORY: Subcategory = {
  id: -1,
  name: 'Неизвестная подкатегория',
  categoryId: -1,
};

// Тип состояния auth
type AuthState = {
  currentUserId: number | null;
};

// Полное состояние Redux для стори
type RootState = {
  users: ReturnType<typeof userSlice.reducer>;
  auth: AuthState;
};

const createMockStore = (preloadedState: Partial<RootState> = {}) => {
  return configureStore({
    reducer: {
      users: userSlice.reducer,
      auth: (state = { currentUserId: null }) => state,
    },
    preloadedState: {
      users: {
        users: [],
        currentUser: null,
        credentialsByEmail: {},
        nextUserId: 51,
        isLoading: false,
        error: null,
      },
      auth: { currentUserId: null },
      ...preloadedState,
    },
  });
};

const withProviders: Decorator = (Story, context) => (
  <Provider store={createMockStore()}>
    <MemoryRouter>
      <Story {...context} />
    </MemoryRouter>
  </Provider>
);

const meta: Meta<typeof UserSkills> = {
  title: 'Widgets/UserSkills',
  component: UserSkills,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  decorators: [withProviders],
};

export default meta;
type Story = StoryObj<typeof UserSkills>;

// Стори 1: С навыками (авторизованный пользователь)
export const Default: Story = {
  name: 'С навыками',
  render: () => {
    const mockUser: User = {
      id: 1,
      avatarUrl: 'https://via.placeholder.com/150/336699/FFFFFF?text=User+Avatar',
      name: 'Анна Иванова',
      location: UNKNOWN_CITY,
      dateOfBirth: '1990-01-01',
      gender: 'female',
      email: 'anna@example.com',
      password: 'secret',
      about: 'Люблю учить и учиться!',
      liked: 3,
      likedUserIds: [2, 3],
      skillCanTeach: UNKNOWN_SKILL,
      subcategoriesWantToLearn: [UNKNOWN_SUBCATEGORY],
      images: ['https://via.placeholder.com/150/336699/FFFFFF?text=User+Avatar'],
    };

    const store = createMockStore({
      users: {
        users: [mockUser],
        currentUser: mockUser,
        credentialsByEmail: {
          'anna@example.com': { id: 1, email: 'anna@example.com', password: 'secret' },
        },
        nextUserId: 52,
        isLoading: false,
        error: null,
      },
      auth: { currentUserId: 1 },
    });

    return (
      <Provider store={store}>
        <div
          style={{
            padding: '2rem',
            backgroundColor: 'var(--color-background)',
            minHeight: '100vh',
          }}
        >
          <UserSkills />
        </div>
      </Provider>
    );
  },
};

// Стори 2: Пустое состояние
export const EmptyState: Story = {
  name: 'Пустое состояние',
  render: () => {
    const emptyStore = createMockStore({
      users: {
        users: [],
        currentUser: null,
        credentialsByEmail: {},
        nextUserId: 51,
        isLoading: false,
        error: null,
      },
      auth: { currentUserId: null },
    });

    return (
      <Provider store={emptyStore}>
        <div
          style={{
            padding: '2rem',
            backgroundColor: 'var(--color-background)',
            minHeight: '100vh',
            maxWidth: '800px',
            margin: '0 auto',
          }}
        >
          <UserSkills />
        </div>
      </Provider>
    );
  },
};

// Стори 3: Много навыков
export const ManySkills: Story = {
  name: 'Много навыков',
  render: () => {
    const mockUsers: User[] = [
      {
        id: 1,
        avatarUrl: 'https://via.placeholder.com/150/FF6347/FFFFFF?text=Guitar',
        name: 'Иван Петров',
        location: { id: 1, name: 'Москва' },
        dateOfBirth: '1985-05-15',
        gender: 'male',
        email: 'ivan@example.com',
        password: 'secret',
        about: 'Гитарист-любитель, готов делиться опытом.',
        liked: 5,
        likedUserIds: [2],
        skillCanTeach: {
          id: 101,
          subcategoryId: 1,
          name: 'Интенсив по игре на гитаре',
          description: 'Научу играть ваши любимые песни за 10 уроков.',
        },
        subcategoriesWantToLearn: [],
        images: ['https://via.placeholder.com/150/FF6347/FFFFFF?text=Guitar'],
      },
      {
        id: 2,
        avatarUrl: '',
        name: 'Мария Сидорова',
        location: { id: 2, name: 'Санкт-Петербург' },
        dateOfBirth: '1992-03-20',
        gender: 'female',
        email: 'maria@example.com',
        password: 'secret',
        about: 'Изучаю UX/UI, готова обмениваться знаниями.',
        liked: 2,
        likedUserIds: [],
        skillCanTeach: {
          id: 102,
          subcategoryId: 2,
          name: 'UX/UI дизайн для начинающих',
          description: 'Создадим первый интерфейс вместе. Основы Figma.',
        },
        subcategoriesWantToLearn: [],
        images: [],
      },
    ];

    const store = createMockStore({
      users: {
        users: mockUsers,
        currentUser: mockUsers[0],
        credentialsByEmail: {
          'ivan@example.com': { id: 1, email: 'ivan@example.com', password: 'secret' },
          'maria@example.com': { id: 2, email: 'maria@example.com', password: 'secret' },
        },
        nextUserId: 53,
        isLoading: false,
        error: null,
      },
      auth: { currentUserId: 1 },
    });

    return (
      <Provider store={store}>
        <div
          style={{
            padding: '2rem',
            backgroundColor: 'var(--color-background)',
            minHeight: '100vh',
          }}
        >
          <UserSkills />
        </div>
      </Provider>
    );
  },
};
