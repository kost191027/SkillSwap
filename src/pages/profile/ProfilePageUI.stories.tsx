import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { ProfilePageUI } from './ProfilePageUI';
import type { User } from '../../api/types';

const noop = () => {};

// Мок-данные для пользователя с правильной структурой City (без country)
const mockUser: User = {
  id: 1,
  avatarUrl: 'https://i.pravatar.cc/300',
  name: 'John Doe',
  location: {
    id: 101,
    name: 'New York', // Только name, без country
  },
  dateOfBirth: '1990-01-01',
  age: '33',
  gender: 'male',
  about: 'Software developer with 5+ years of experience',
  greeting: 'Привет! Я Джон, и я люблю программировать.',
  liked: 0,
  likedUserIds: [],
  skillCanTeach: {
    id: 1,
    subcategoryId: 1,
    name: 'JavaScript',
    description: 'Могу научить программированию на JavaScript'
  },
  images: [
    'https://i.pravatar.cc/300',
    'https://i.pravatar.cc/400'
  ],
  subcategoriesWantToLearn: [
    { id: 2, name: 'Design', categoryId: 1 }
  ]
};

const meta: Meta<typeof ProfilePageUI> = {
  title: 'Pages/ProfilePageUI',
  component: ProfilePageUI,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof ProfilePageUI>;

export const Default: Story = {
  args: {
    headerOnSearchChange: noop,
    headerOnCompactActionClick: noop,
    headerOnLogout: noop,
    userData: mockUser,
  },
};

export const Loading: Story = {
  args: {
    headerOnSearchChange: noop,
    headerOnCompactActionClick: noop,
    headerOnLogout: noop,
    userData: null,
    isLoading: true,
  },
};

export const Error: Story = {
  args: {
    headerOnSearchChange: noop,
    headerOnCompactActionClick: noop,
    headerOnLogout: noop,
    userData: null,
    error: 'Не удалось загрузить профиль',
  },
};

export const Empty: Story = {
  args: {
    headerOnSearchChange: noop,
    headerOnCompactActionClick: noop,
    headerOnLogout: noop,
    userData: null,
  },
};