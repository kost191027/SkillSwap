import { MemoryRouter } from 'react-router-dom';
import { CardSkill } from './CardSkill';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof CardSkill> = {
  title: 'Widgets/CardSkill',
  component: CardSkill,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div style={{ padding: '40px' }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CardSkill>;

const mockUser = {
  id: 1,
  avatarUrl: 'https://i.pravatar.cc/150?img=1',
  name: 'Александр Иванов',
  location: 'Белгород',
  age: '34 года',
  description: 'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое',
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
      name: 'Дизайн',
    },
  ],
};

export const CompactCard: Story = {
  name: 'Compact (с лайком и кнопкой)',
  args: {
    user: mockUser,
    variant: 'compact',
    isLiked: false,
    onLikeClick: () => console.log('Лайк кликнут'),
    onDetailClick: () => console.log('Подробнее кликнуто'),
  },
};

export const CompactCardisLiked: Story = {
  name: 'Compact (с лайком и кнопкой)',
  args: {
    user: mockUser,
    variant: 'compact',
    isLiked: true,
    onLikeClick: () => console.log('Лайк кликнут'),
    onDetailClick: () => console.log('Подробнее кликнуто'),
  },
};

export const DetailedCard: Story = {
  name: 'Detailed (без лайка и кнопки)',
  args: {
    user: mockUser,
    variant: 'detailed',
  },
};
