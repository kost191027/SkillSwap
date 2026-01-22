import type { Meta, StoryObj } from '@storybook/react';
import UsersList from './index';

const meta: Meta<typeof UsersList> = {
  title: 'Widgets/UsersList',
  component: UsersList,
};

export default meta;
type Story = StoryObj<typeof UsersList>;

const mockUsers = await fetch('/db/users.json').then((res) => res.json());

export const All: Story = {
  name: 'Подходящие предложения',
  args: {
    title: 'Подходящие предложения',
    mode: 'all',
    users: mockUsers.users,
  },
};

export const Popular: Story = {
  name: 'Популярное',
  args: {
    title: 'Популярное',
    mode: 'likes',
    users: mockUsers.users,
  },
};

export const New: Story = {
  name: 'Новое',
  args: {
    title: 'Новое',
    mode: 'created',
    users: mockUsers.users,
  },
};

export const Recommended: Story = {
  name: 'Рекомендуем',
  args: {
    title: 'Рекомендуем',
    mode: 'recommended',
    users: mockUsers.users,
  },
};
