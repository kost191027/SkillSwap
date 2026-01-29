import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/providers/store';
import RegistrationWizard from '../../widgets/RegistrationWizard/RegistrationWizard';
import type { RegistrationData } from '../../widgets/RegistrationWizard/RegistrationWizard';
import { useNavigate } from 'react-router-dom';
import styles from './RegisterPage.module.css';

import { addUser, clearUsersError } from '../../entities/user/model';
import type { City, Skill, Subcategory } from '../../api/types';

export interface RegisterPageProps {
  onLogoClick?: () => void;
  onClose?: () => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({
  onLogoClick,
  onClose,
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // Получаем ошибку из Redux
  const error = useAppSelector((state) => state.users.error);

  const handleLogoClick = onLogoClick || (() => navigate('/'));
  const handleClose = onClose || (() => navigate('/'));

  const handleRegistrationSubmit = (data: RegistrationData) => {
    const newUserPayload = {
      profile: {
        avatarUrl: data.avatarBase64 || '',
        name: data.name || '',
        dateOfBirth: data.birthDate || '',
        age: '',
        gender: data.gender || '',
        location: {
          id: 0,
          name: data.city || '',
        } as City,
        email: data.email || '',
        password: data.password || '',
        about: data.description || '',
        greeting: '',
        skillCanTeach: {
          id: data.categoryId,
          subcategoryId: data.subcategoryId || 0,
          name: data.skillName || '',
          description: data.description || '',
        } as Skill,
        images: data.imagesBase64 ? [data.imagesBase64] : [],
        subcategoriesWantToLearn: (data.wantToLearn || []).map(item => ({
          id: item.subcategoryId,
          name: item.name || '',
          categoryId: item.categoryId || 0,
        })) as Subcategory[],
        liked: 0,
        likedUserIds: [],
      },
      email: data.email || '',
      password: data.password || '',
    };

    dispatch(addUser(newUserPayload));

    if (!error) {
      console.log('Регистрация успешна:', data);
      navigate('/');
    }
  };

  useEffect(() => {
    if (error) {
      dispatch(clearUsersError());
    }
  }, [error, dispatch]);

  return (
    <div className={styles.registerPage}>
      <div className={styles.content}>
        <RegistrationWizard
          onLogoClick={handleLogoClick}
          onClose={handleClose}
          onSubmit={handleRegistrationSubmit}
        />
      </div>
      {error && (
        <div className={styles.errorMessage}>
          Ошибка: {error}
        </div>
      )}
    </div>
  );
};

export default RegisterPage;
