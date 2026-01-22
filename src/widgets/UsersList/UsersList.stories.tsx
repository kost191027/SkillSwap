import type { Meta, StoryObj } from '@storybook/react';
import UsersList from './index';

const meta: Meta<typeof UsersList> = {
  title: 'Widgets/UsersList',
  component: UsersList,
};

export default meta;
type Story = StoryObj<typeof UsersList>;

// Простые мок-данные на основе вашей структуры
const mockUsers = [
  {
    id: 1,
    avatarUrl: 'https://i.pravatar.cc/150?img=1',
    name: 'Александр Иванов',
    location: 'Москва',
    age: '34 года',
    greeting: 'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое',
    skillCanTeach: {
      id: 1,
      name: 'Scrum в реальных проектах',
    },
    subcategoriesWantToLearn: [
      { id: 9, name: 'Английский' },
      { id: 25, name: 'Музыка и звук' },
      { id: 36, name: 'Йога и медитация' },
    ],
  },
  {
    id: 2,
    avatarUrl: 'https://i.pravatar.cc/150?img=2',
    name: 'Мария Петрова',
    location: 'Санкт-Петербург',
    age: '35 лет',
    skillCanTeach: {
      id: 4,
      name: 'Английский для IT-специалистов',
    },
    subcategoriesWantToLearn: [
      { id: 7, name: 'Проектное управление' },
      { id: 30, name: 'Личностное развитие' },
      { id: 42, name: 'Баланс жизни и работы' },
    ],
  },
  {
    id: 3,
    avatarUrl: 'https://i.pravatar.cc/150?img=3',
    name: 'Дмитрий Смирнов',
    location: 'Новосибирск',
    age: '31 год',
    skillCanTeach: {
      id: 5,
      name: 'Сведение музыки в Ableton Live',
    },
    subcategoriesWantToLearn: [
      { id: 18, name: 'Приготовление еды' },
      { id: 37, name: 'Питание и ЗОЖ' },
      { id: 40, name: 'Физические тренировки' },
    ],
  },
  // Добавьте еще несколько пользователей для демонстрации
  {
    id: 4,
    avatarUrl: 'https://i.pravatar.cc/150?img=4',
    name: 'Анна Козлова',
    location: 'Екатеринбург',
    age: '38 лет',
    skillCanTeach: {
      id: 6,
      name: 'Медитация для начинающих',
    },
    subcategoriesWantToLearn: [
      { id: 22, name: 'Рисование и иллюстрация' },
      { id: 35, name: 'Коучинг' },
      { id: 38, name: 'Ментальное здоровье' },
    ],
  },
];

export const All: Story = {
  name: 'Подходящие предложения',
  args: {
    title: 'Подходящие предложения',
    mode: 'all',
    users: mockUsers,
  },
};

export const Popular: Story = {
  name: 'Популярное',
  args: {
    title: 'Популярное',
    mode: 'popular',
    users: mockUsers,
  },
};

export const Likes: Story = {
  name: 'Похожие предложения',
  args: {
    title: 'Похожие предложения',
    mode: 'likes',
    users: mockUsers,
  },
};

export const New: Story = {
  name: 'Новое',
  args: {
    title: 'Новое',
    mode: 'created',
    users: mockUsers,
  },
};

export const Recommended: Story = {
  name: 'Рекомендуем',
  args: {
    title: 'Рекомендуем',
    mode: 'recommended',
    users: mockUsers,
  },
};
