import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter, Routes, Route, useOutletContext } from 'react-router-dom';
import Profile from './Profile';
import { PersonalData } from '../PersonalData';
import type { User } from '../../api/types';
import { UserRequests } from '../../pages/profile/ui/Requests/UserRequests';
import { UserExchanges } from '../../pages/profile/ui/Exchanges/UserExchanges';
import { UserFavorites } from '../../pages/profile/ui/Favorites/UserFavorites';
import { UserSkills } from '../../pages/profile/ui/Skills/UserSkills';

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
    subcategoriesWantToLearn: []
};

// Имитация AppRouter
const MockPersonalDataWrapper = () => {
    const user = useOutletContext<User | null>();
    const [formData, setFormData] = React.useState({
        name: '',
        email: 'user@example.com',
        about: '',
        city: '',
        gender: '',
        date: null as Date | null,
    });
    // Имитация реальных городов из city.json для Storybook
    const citiesList = [
        { value: 'Белгород', label: 'Белгород' },
        { value: 'Владимир', label: 'Владимир' },
        { value: 'Вологда', label: 'Вологда' },
        { value: 'Владикавказ', label: 'Владикавказ' },
        { value: 'Грозный', label: 'Грозный' },
    ];

    React.useEffect(() => {
        if (user) {
            setFormData({
                name: user.name,
                email: 'user@example.com',
                about: user.about,
                city: user.location.name,
                gender: user.gender,
                date: new Date(user.dateOfBirth),
            });
        }
    }, [user]);

    if (!user) {
        return <div>Loading...</div>;
    }

    const props = {
        emailValue: formData.email,
        emailOnChange: (value: string) => setFormData(prev => ({ ...prev, email: value })),
        nameValue: formData.name,
        nameOnChange: (value: string) => setFormData(prev => ({ ...prev, name: value })),
        dateValue: formData.date,
        dateOnChange: (date: Date | null) => setFormData(prev => ({ ...prev, date })),
        genderValue: formData.gender,
        genderOnChange: (value: string) => setFormData(prev => ({ ...prev, gender: value })),
        cityValue: formData.city,
        cities: citiesList,
        cityOnChange: (value: string) => setFormData(prev => ({ ...prev, city: value })),
        aboutValue: formData.about,
        aboutOnChange: (value: string) => setFormData(prev => ({ ...prev, about: value })),
        saveOnClick: () => { console.log('Saving:', formData); },
        foto: user.avatarUrl,
        iconOnClick: () => { },
    };
    return <PersonalData {...props} />;
};

const meta: Meta<typeof Profile> = {
    title: 'Widgets/Profile',
    component: Profile,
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
                    <Route path="/profile" element={
                        <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                            <Story args={{ ...context.args }} />
                        </div>
                    }>
                        <Route path="personal" element={<MockPersonalDataWrapper />} />
                        <Route path="requests" element={<UserRequests />} />
                        <Route path="exchanges" element={<UserExchanges />} />
                        <Route path="favorites" element={<UserFavorites />} />
                        <Route path="skills" element={<UserSkills />} />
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
