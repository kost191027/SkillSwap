import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Profile from './Profile';

import { PersonalDataContainer } from '../PersonalData';
import type { User } from '../../api/types';
import { UserRequests } from '../UserRequests';
import { UserExchanges } from '../UserExchanges';
import { UserFavorites } from '../UserFavorites';
import { UserSkills } from '../UserSkills';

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
    subcategoriesWantToLearn: [],
    greeting: 'Привет, я Иван!'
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
                        <Route path="personal" element={<PersonalDataContainer />} />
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
