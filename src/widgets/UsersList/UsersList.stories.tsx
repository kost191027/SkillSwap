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
    greeting: 'Преподаю английский с 2015 года',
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
    greeting: 'Музыкант и саунд-продюсер',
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
  {
    id: 4,
    avatarUrl: 'https://i.pravatar.cc/150?img=4',
    name: 'Анна Козлова',
    location: 'Екатеринбург',
    age: '38 лет',
    greeting: 'Обучаю медитации и осознанности',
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
  {
    id: 5,
    avatarUrl: 'https://i.pravatar.cc/150?img=5',
    name: 'Сергей Васильев',
    location: 'Казань',
    age: '29 лет',
    greeting: 'Фронтенд разработчик',
    skillCanTeach: {
      id: 7,
      name: 'React и TypeScript',
    },
    subcategoriesWantToLearn: [
      { id: 15, name: 'Дизайн интерфейсов' },
      { id: 28, name: 'Копирайтинг' },
      { id: 41, name: 'Тайм-менеджмент' },
    ],
  },
  {
    id: 6,
    avatarUrl: 'https://i.pravatar.cc/150?img=6',
    name: 'Ольга Новикова',
    location: 'Ростов-на-Дону',
    age: '27 лет',
    greeting: 'Дизайнер и иллюстратор',
    skillCanTeach: {
      id: 8,
      name: 'Figma и веб-дизайн',
    },
    subcategoriesWantToLearn: [
      { id: 12, name: 'Маркетинг' },
      { id: 33, name: 'Публичные выступления' },
      { id: 45, name: 'Самомотивация' },
    ],
  },
];

export const All: Story = {
  name: 'Подходящие предложения (3 карточки + кнопка "Сначала новые")',
  args: {
    title: 'Подходящие предложения',
    mode: 'all', // 3 карточки с кнопкой сортировки
    users: mockUsers,
  },
};

export const Popular: Story = {
  name: 'Популярное (3 карточки + кнопка "Смотреть все")',
  args: {
    title: 'Популярное',
    mode: 'popular', // 3 карточки с кнопкой
    users: mockUsers,
  },
};

export const Likes: Story = {
  name: 'Похожие предложения (4 карточки + БЕЗ кнопки)',
  args: {
    title: 'Похожие предложения',
    mode: 'likes', // 4 карточки БЕЗ кнопки
    users: mockUsers,
  },
};

export const New: Story = {
  name: 'Новое (3 карточки + кнопка "Смотреть все")',
  args: {
    title: 'Новое',
    mode: 'created', // 3 карточки с кнопкой
    users: mockUsers,
  },
};

export const Recommended: Story = {
  name: 'Рекомендуем (3 карточки БЕЗ кнопки)',
  args: {
    title: 'Рекомендуем',
    mode: 'recommended', // 3 карточки БЕЗ кнопки
    users: mockUsers,
  },
};

// Дополнительная история для демонстрации разных вариантов
export const AllVariations: Story = {
  name: 'Все варианты в одном',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
      <div>
        <h3 style={{ marginBottom: '20px' }}>Подходящие предложения (3 карточки + кнопка сортировки)</h3>
        <UsersList
          title='Подходящие предложения'
          mode='all'
          users={mockUsers}
        />
      </div>
      
      <div>
        <h3 style={{ marginBottom: '20px' }}>Популярное (3 карточки + кнопка)</h3>
        <UsersList
          title='Популярное'
          mode='popular'
          users={mockUsers}
        />
      </div>
      
      <div>
        <h3 style={{ marginBottom: '20px' }}>Похожие предложения (4 карточки + БЕЗ кнопки)</h3>
        <UsersList
          title='Похожие предложения'
          mode='likes'
          users={mockUsers}
        />
      </div>
      
      <div>
        <h3 style={{ marginBottom: '20px' }}>Новое (3 карточки + кнопка)</h3>
        <UsersList
          title='Новое'
          mode='created'
          users={mockUsers}
        />
      </div>
      
      <div>
        <h3 style={{ marginBottom: '20px' }}>Рекомендуем (3 карточки БЕЗ кнопки)</h3>
        <UsersList
          title='Рекомендуем'
          mode='recommended'
          users={mockUsers}
        />
      </div>
    </div>
  ),
};