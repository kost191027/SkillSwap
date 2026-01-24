import React from 'react';
import { useOutletContext } from 'react-router-dom';
import type { User } from '../../../api/types';
import { getCities } from '../../../api';
import PersonalData from '../PersonalData';

export const PersonalDataContainer = () => {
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
        saveDisabled: false,
    };
    return <PersonalData {...props} />;
};
