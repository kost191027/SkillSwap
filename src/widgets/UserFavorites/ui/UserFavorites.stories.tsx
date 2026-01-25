import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import UserFavorites from './UserFavorites';
import type { User } from '../../../api/types';

// Моковые данные для визуальной проверки
const mockUsers: User[] = [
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
        skillCanTeach: { id: 1, name: 'Создание веб-приложений на Vue.js 3', description: '', subcategoryId: 1 },
        images: [],
        subcategoriesWantToLearn: [{ id: 1, name: 'Веб-разработка', categoryId: 1 }],
        greeting: '',
    },
    {
        id: 2,
        name: 'Мария Петрова',
        avatarUrl: 'https://i.pravatar.cc/150?img=5',
        dateOfBirth: '1989-01-01',
        gender: 'female',
        location: { id: 2, name: 'Санкт-Петербург' },
        about: '',
        age: '35 лет',
        liked: 0,
        skillCanTeach: { id: 2, name: 'Английский для IT-специалистов', description: '', subcategoryId: 2 },
        images: [],
        subcategoriesWantToLearn: [{ id: 3, name: 'Проектное управление', categoryId: 2 }],
        greeting: '',
    },
    {
        id: 3,
        name: 'Дмитрий Смирнов',
        avatarUrl: 'https://i.pravatar.cc/150?img=3',
        dateOfBirth: '1993-01-01',
        gender: 'male',
        location: { id: 3, name: 'Новосибирск' },
        about: '',
        age: '31 год',
        liked: 0,
        skillCanTeach: { id: 3, name: 'Сведение музыки в Ableton Live', description: '', subcategoryId: 3 },
        images: [],
        subcategoriesWantToLearn: [{ id: 4, name: 'Приготовление еды', categoryId: 2 }],
        greeting: '',
    },
    {
        id: 4,
        name: 'Елена Соколова',
        avatarUrl: 'https://i.pravatar.cc/150?img=9',
        dateOfBirth: '1996-01-01',
        gender: 'female',
        location: { id: 4, name: 'Екатеринбург' },
        about: '',
        age: '27 лет',
        liked: 15,
        skillCanTeach: { id: 4, name: 'QA Automation', description: '', subcategoryId: 4 },
        images: [],
        subcategoriesWantToLearn: [{ id: 5, name: 'Java', categoryId: 1 }],
        greeting: '',
    },
];

const meta: Meta<typeof UserFavorites> = {
    title: 'Widgets/UserFavorites',
    component: UserFavorites,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof UserFavorites>;

const InteractiveFavorites = () => {
    const [users, setUsers] = useState(mockUsers);
    const [showTooltip, setShowTooltip] = useState(false);

    const handleRemove = (id: number) => {
        setUsers(prev => prev.filter(u => u.id !== id));
        setShowTooltip(true);
        setTimeout(() => setShowTooltip(false), 3000); 
    };

    return (
        <div style={{ position: 'relative', minHeight: '400px' }}>
            {showTooltip && (
                <div style={{
                    position: 'absolute',
                    top: '150px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    zIndex: 1000,
                    fontWeight: '500',
                    transition: 'opacity 0.3s ease-in-out',
                    animation: 'fadeIn 0.3s',
                }}>
                    Пользователь удален из Избранного
                </div>
            )}
            <UserFavorites users={users} onRemove={handleRemove} />
        </div>
    );
};

export const Default: Story = {
    render: () => <InteractiveFavorites />,
};

export const Empty: Story = {
    args: {
        users: [],
        onRemove: () => { },
    },
};
