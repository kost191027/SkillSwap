import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useOutletContext } from 'react-router-dom';
import type { User } from '../api/types';
import MainPage from '../pages/MainPage';
import ProfilePage from '../pages/ProfilePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import FavoritesPage from '../pages/FavoritesPage';
import PageNotFound from '../pages/PageNotFound';
import SkillPage from '../pages/SkillPage';
import ErrorPage from '../pages/ErrorPage';
import { PersonalData } from '../widgets/PersonalData';
import { UserRequests } from '../pages/profile/ui/Requests/UserRequests';
import { UserExchanges } from '../pages/profile/ui/Exchanges/UserExchanges';
import { UserFavorites } from '../pages/profile/ui/Favorites/UserFavorites';
import { UserSkills } from '../pages/profile/ui/Skills/UserSkills';

import { getCities } from '../api';

const PersonalDataWrapper = () => {
  const user = useOutletContext<User | null>();
  const [formData, setFormData] = React.useState({
    name: '',
    // TODO: Получать email из реального объекта пользователя (сейчас API не возвращает email)
    email: 'user@example.com',
    about: '',
    city: '',
    gender: '',
    date: null as Date | null,
  });
  const [citiesList, setCitiesList] = React.useState<{ value: string; label: string }[]>([]);

  React.useEffect(() => {
    const initData = async () => {
      try {
        const cities = await getCities();
        setCitiesList(cities.map(c => ({ value: c.name, label: c.name })));
      } catch (error) {
        console.error("Failed to fetch cities", error);
      }
    };
    initData();
  }, []);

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

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<MainPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/register' element={<RegisterPage />} />
      <Route path='/profile' element={<ProfilePage />}>
        <Route index element={<Navigate to="personal" replace />} />
        <Route path="personal" element={<PersonalDataWrapper />} />
        <Route path="requests" element={<UserRequests />} />
        <Route path="exchanges" element={<UserExchanges />} />
        <Route path="favorites" element={<UserFavorites />} />
        <Route path="skills" element={<UserSkills />} />
      </Route>
      <Route path='/favorites' element={<FavoritesPage />} />
      <Route path='/skill/:id' element={<SkillPage />} />
      <Route path='/error' element={<ErrorPage />} />
      <Route path='*' element={<PageNotFound />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
