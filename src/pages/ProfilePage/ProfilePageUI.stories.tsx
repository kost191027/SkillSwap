import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Profile from '../../widgets/Profile';
import { PersonalData } from '../../widgets/PersonalData';
import type { User } from '../../api/types';

import UserRequests from '../../widgets/UserRequests';
import { UserExchanges } from '../../widgets/UserExchanges';
import UserFavorites from '../../widgets/UserFavorites/ui/UserFavorites';
import { UserSkills } from '../../widgets/UserSkills';
import { ProfilePageUI } from './ProfilePageUI';

// Данные для демонстрации в Storybook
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

// Моковые данные для UserRequests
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

// Моковые данные для UserFavorites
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
      </MemoryRouter>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Profile>;

export const Default: Story = {
  args: {
    userData: mockUserData,
  },
};
