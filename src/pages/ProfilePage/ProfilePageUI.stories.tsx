import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';


import { ProfilePageUI } from './ProfilePageUI';
import Profile from '../../widgets/Profile';
import { PersonalData } from '../../widgets/PersonalData';
import type { User } from '../../api/types';
import UserRequests from '../../widgets/UserRequests';
import { UserExchanges } from '../../widgets/UserExchanges';
import UserFavorites from '../../widgets/UserFavorites/ui/UserFavorites';
import { UserSkills } from '../../widgets/UserSkills';

// Моковые данные (остаются без изменений)
const mockUserData: User = {
  id: 1,
  name: 'Иван Иванов',
  avatarUrl: '',
  dateOfBirth: '1990-01-01',
  gender: 'male',
  location: { id: 1, name: 'Москва' },
  about: 'Frontend разработчик с 5-летним стажем.',
  age: '33',
  liked: 10,
  skillCanTeach: { id: 1, name: 'React', description: '', subcategoryId: 1 },
  images: [],
  subcategoriesWantToLearn: [],
  greeting: 'Привет, я Иван!',
  likedUserIds: [],
};

const mockRequestItems = [
  {
    skill: {
      id: 1,
      name: 'Веб‑разработка',
      description: 'Создание сайтов и приложений на React, TypeScript.',
      category: 'IT',
      subcategory: 'Frontend',
      images: [
        'https://placehold.co/324x324/4A90E2/FFFFFF?text=1',
        'https://placehold.co/324x324/50C878/FFFFFF?text=2',
      ],
      userId: 1001,
    },
    isLiked: false,
    onLike: () => console.log('Liked'),
    onShare: () => console.log('Shared'),
    onMoreDetails: () => console.log('Details'),
    isOwner: false,
    requestSent: true,
  },
];

const mockFavoriteUsers = [
  {
    id: 1,
    name: 'Александр Иванов',
    avatarUrl: 'https://i.pravatar.cc/150?img=11',
    dateOfBirth: '1990-01-01',
    gender: 'male',
    location: { id: 1, name: 'Белгород' },
    about: '',
    age: '34 года',
    liked: 42,
    skillCanTeach: {
      id: 1,
      name: 'Создание веб-приложений на Vue.js 3',
      description: '',
      subcategoryId: 1,
    },
    images: [],
    subcategoriesWantToLearn: [{ id: 1, name: 'Веб-разработка', categoryId: 1 }],
    greeting: '',
    likedUserIds: [],
  },
];

// Создаём фиктивное Redux-хранилище
const createMockStore = () => {
  return configureStore({
    reducer: {}, // Можно добавить редукторы, если нужно
    preloadedState: {}, // Или заполнить начальное состояние
  });
};

const meta: Meta<typeof ProfilePageUI> = {
  title: 'Pages/ProfilePageUI',
  component: ProfilePageUI,
  parameters: {
    layout: 'fullscreen',
    viewport: {
      defaultViewport: 'desktop',
    },
  },
  decorators: [
    (Story, context) => (
      <MemoryRouter initialEntries={['/profile/personal']}>
        <Provider store={createMockStore()}>
          <Routes>
            <Route
              path='/profile'
              element={
                <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                  <Story args={{ ...context.args }} />
                </div>
              }
            >
              <Route path='personal' element={<PersonalData />} />
              <Route path='requests' element={<UserRequests items={mockRequestItems} />} />
              <Route path='exchanges' element={<UserExchanges />} />
              <Route
                path='favorites'
                element={<UserFavorites users={mockFavoriteUsers} onRemove={() => {}} />}
              />
              <Route path='skills' element={<UserSkills />} />
            </Route>
          </Routes>
        </Provider>
      </MemoryRouter>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof ProfilePageUI>;

export const Default: Story = {
  args: {
    userData: mockUserData,
    headerOnSearchChange: () => {},
    headerOnLogout: () => {},
  },
};
