import type { Meta, StoryObj } from '@storybook/react';
import SkillDescription from './SkillDescription';

const meta = {
  title: 'Components/SkillDescription',
  component: SkillDescription,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isLiked: { control: 'boolean' },
    isOwner: { control: 'boolean' },
    requestSent: { control: 'boolean' },
    onLike: { action: 'liked' },
    onShare: { action: 'shared' },
    onMoreDetails: { action: 'more details clicked' },
    onMoreOptions: { action: 'more options clicked' },
  },
} satisfies Meta<typeof SkillDescription>;

export default meta;
type Story = StoryObj<typeof SkillDescription>;

const defaultSkill = {
  id: 1,
  name: 'Игра на барабанах',
  description: 'Привет! Я играю на барабанах уже больше 10 лет...',
  category: 'Творчество и искусство',
  subcategory: 'Музыка и звук',
  userId: 123,
  images: [
    'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1545235617-9465d2a55698?w-800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=800&auto=format&fit=crop',
  ],
};

export const Default: Story = {
  args: {
    skill: defaultSkill,
    isLiked: false,
    isOwner: false,
    requestSent: false,
  },
};

export const Liked: Story = {
  args: {
    skill: defaultSkill,
    isLiked: true,
    isOwner: false,
    requestSent: false,
  },
  name: 'С лайком',
};

export const RequestSent: Story = {
  args: {
    skill: defaultSkill,
    isLiked: false,
    isOwner: false,
    requestSent: true,
  },
  name: 'Обмен предложен',
};

export const WithMoreOptions: Story = {
  args: {
    skill: defaultSkill,
    isLiked: true,
    isOwner: false,
    requestSent: false,
  },
  name: 'С лайком и дополнительными опциями',
};

export const WithLongDescription: Story = {
  args: {
    skill: {
      ...defaultSkill,
      id: 3,
      name: 'Вязание свитеров',
      description:
        'Создаю теплые и стильные свитера ручной работы. Использую натуральные материалы: шерсть мериноса, альпаку, кашемир. Работаю в различных техниках: реглана, круговая вязка, жаккардовые узоры. Могу сделать свитер по вашим меркам с индивидуальным дизайном. Среднее время изготовления - 2-3 недели в зависимости от сложности. Также провожу мастер-классы для начинающих.',
      images: [
        'https://images.unsplash.com/photo-1534960680480-ca9853707c10?w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&auto=format&fit=crop',
      ],
    },
    isLiked: true,
    isOwner: false,
    requestSent: false,
  },
  name: 'С длинным описанием',
};

export const MultipleImages: Story = {
  args: {
    skill: {
      ...defaultSkill,
      name: 'Кулинарные мастер-классы',
      description:
        'Провожу кулинарные мастер-классы по итальянской кухне. Учу готовить пасту, ризотто и тирамису.',
      images: [
        'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&auto=format&fit=crop',
      ],
    },
    isLiked: true,
    isOwner: false,
    requestSent: false,
  },
  name: 'Много изображений (5+)',
};
