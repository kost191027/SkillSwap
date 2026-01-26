import React from 'react';
import { useOutletContext } from 'react-router-dom';
import type { User } from '../../../api/types';
import { getCities } from '../../../api';
import PersonalData from '../PersonalData';
import { useForm } from '../../../shared/lib/hooks/useForm';
import { personalDataValidation } from '../../../shared/lib/validation/login';

export const PersonalDataContainer = () => {
    const user = useOutletContext<User | null>();
    const { values, errors, touched, handleChange, handleBlur, setValues } = useForm(
        {
            name: '',
            email: 'user@example.com',
            about: '',
            city: '',
            gender: '',
            date: null as Date | null,
        },
        personalDataValidation
    );
    const [citiesList, setCitiesList] = React.useState<{ value: string; label: string }[]>([]);

    React.useEffect(() => {
        const initData = async () => {
            try {
                const cities = await getCities();
                setCitiesList(cities.map((c) => ({ value: c.name, label: c.name })));
            } catch (error) {
                console.error('Failed to fetch cities', error);
            }
        };
        initData();
    }, []);

    React.useEffect(() => {
        if (user) {
            setValues({
                name: user.name,
                email: 'user@example.com',
                about: user.about,
                city: user.location.name,
                gender: user.gender,
                date: new Date(user.dateOfBirth),
            });
        }
    }, [user, setValues]);

    if (!user) return <div>Loading...</div>;

    return (
        <PersonalData
            emailValue={values.email}
            emailOnChange={(val) => handleChange('email', val)}
            nameValue={values.name}
            nameOnChange={(val) => handleChange('name', val)}
            dateValue={values.date}
            dateOnChange={(date) => handleChange('date', date as any)}
            genderValue={values.gender}
            genderOnChange={(val) => handleChange('gender', val)}
            cityValue={values.city}
            cities={citiesList}
            cityOnChange={(val) => handleChange('city', val)}
            aboutValue={values.about}
            aboutOnChange={(val) => handleChange('about', val)}
            saveOnClick={() => console.log('Saving:', values)}
            foto={user.avatarUrl}
            iconOnClick={() => { }}
            saveDisabled={false}
            errors={{
                email: touched.email ? errors.email : undefined,
                name: touched.name ? errors.name : undefined,
            }}
            onBlur={(field) => handleBlur(field as any)}
        />
    );
};
