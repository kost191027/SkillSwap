import type { Meta, StoryObj } from '@storybook/react-vite';
import { MainPageView } from './MainPageView';
import { BrowserRouter } from 'react-router-dom';

const meta: Meta<typeof MainPageView> = {
  title: 'Pages/MainPageView',
  component: MainPageView,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MainPageView>;

const mockUser = {
  id: 1,
  avatarUrl: 'https://i.pravatar.cc/150?img=1',
  name: 'Александр',
  location: 'Белгород',
  age: '34 года',
  greeting: '',
  skillCanTeach: {
    id: 1,
    name: 'Создание веб-приложений на Vue.js 3',
  },
  subcategoriesWantToLearn: [
    {
      id: 1,
      name: 'Веб-разработка',
    },
    {
      id: 2,
      name: 'Мобильная разработка',
    },
    {
      id: 3,
      name: 'Мобильная разработка',
    },
  ],
  isLiked: false,
  likesCount: 42,
  onLikeClick: () => console.log('Лайк'),
  onDetailClick: () => console.log('Подробнее'),
};

// Создаем массивы пользователей
const popularUsers = [
  {
    ...mockUser,
    id: 1,
    name: 'Иван',
    location: 'Санкт-Петербург',
    skillCanTeach: { id: 1, name: 'Игра на барабанах' },
  },
  {
    ...mockUser,
    id: 2,
    name: 'Мария',
    location: 'Екатеринбург',
    skillCanTeach: { id: 2, name: 'Английский язык' },
  },
  {
    ...mockUser,
    id: 3,
    name: 'Виктория',
    location: 'Кемерово',
    skillCanTeach: { id: 3, name: 'Игра на барабанах' },
  },
];

const newUsers = [
  {
    ...mockUser,
    id: 4,
    name: 'Максим',
    location: 'Москва',
    skillCanTeach: { id: 4, name: 'Английский язык' },
  },
  {
    ...mockUser,
    id: 5,
    name: 'Елизавета',
    location: 'Владивосток',
    skillCanTeach: { id: 5, name: 'Английский язык' },
  },
  {
    ...mockUser,
    id: 6,
    name: 'Елена',
    location: 'Красноярск',
    skillCanTeach: { id: 6, name: 'Английский язык' },
  },
];

const recommendedUsers = [
  {
    ...mockUser,
    id: 7,
    name: 'Константин',
    location: 'Иркутск',
    skillCanTeach: { id: 7, name: 'Английский язык' },
  },
  {
    ...mockUser,
    id: 8,
    name: 'София',
    location: 'Абакан',
    skillCanTeach: { id: 8, name: 'Английский язык' },
  },
  {
    ...mockUser,
    id: 9,
    name: 'Александр',
    location: 'Казань',
    skillCanTeach: { id: 9, name: 'Маркетинг' },
  },
];

// Базовый стори (не авторизован)
export const Default: Story = {
  args: {
    popularUsers,
    newUsers,
    recommendedUsers,
    isAuth: false,
    searchValue: '',
  },
};
