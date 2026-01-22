import { MemoryRouter } from 'react-router-dom';
import { CardSkill } from './CardSkill';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof CardSkill> = {
  title: 'Widgets/CardSkill',
  component: CardSkill,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div style={{ padding: '20px' }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CardSkill>;

export const Card: Story = {
  args: {
    user: {
      id: 1,
      avatarUrl: 'https://i.pravatar.cc/150?img=1',
      name: 'Александр',
      location: 'Белгород',
      age: '34 года',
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
    },
  },
};


export const Liked: Story = {
  args: {
    user: {
      id: 1,
      avatarUrl: 'https://i.pravatar.cc/150?img=1',
      name: 'Александр',
      location: 'Белгород',
      age: '34 года',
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
    },
    isLiked: true,
  },
};