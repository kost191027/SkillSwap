import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/providers/store';
import RegistrationWizard from '../../widgets/RegistrationWizard/RegistrationWizard';
import type { RegistrationData } from '../../widgets/RegistrationWizard/RegistrationWizard';
import { useNavigate } from 'react-router-dom';
import styles from './RegisterPage.module.css';

import { addUser, clearUsersError } from '../../entities/user/model';
import type { City, Skill, Subcategory } from '../../api/types';
import { RegistrationStep3Modal } from '../modals/RegistrationStep3Modal';
import { loginThunk } from '../../features/auth/authSlice'; 

export interface RegisterPageProps {
  onLogoClick?: () => void;
  onClose?: () => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onLogoClick, onClose }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // Состояние для управления модальным окном
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Состояние для хранения данных регистрации
  const [registrationData, setRegistrationData] = useState<RegistrationData | null>(null);

  // Получаем ошибку из Redux
  const error = useAppSelector((state) => state.users.error);

  const handleLogoClick = onLogoClick || (() => navigate('/'));
  const handleClose = onClose || (() => navigate('/'));

  const handleRegistrationSubmit = (data: RegistrationData) => {
    // Сохраняем данные регистрации в состояние
    setRegistrationData(data);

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
        subcategoriesWantToLearn: (data.wantToLearn || []).map((item) => ({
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
      // Открываем модальное окно
      setIsModalOpen(true);
    }
  };

  // Обработчики для модального окна
  const handleModalClose = () => {
    setIsModalOpen(false);
    navigate('/'); // Переход на главный экран
  };

  const handleModalConfirm = async () => {
    setIsModalOpen(false);

    if (!registrationData) {
      console.error('Нет данных регистрации');
      navigate('/');
      return;
    }

    const email = registrationData.email;
    const password = registrationData.password;

    if (!email || !password) {
      console.error('Недостаточно данных для авторизации');
      navigate('/login');
      return;
    }

    try {
      const result = await dispatch(loginThunk({
        email,
        password,
        redirectTo: '/'
      })).unwrap();

      navigate(result.redirectTo);
    } catch (error) {
      console.error('Ошибка авторизации:', error);
      navigate('/login');
    }
  };

  const handleModalEdit = () => {
    setIsModalOpen(false);
  };

  // Обработчики для модального окна
  const handleModalClose = () => {
    setIsModalOpen(false);
    navigate('/'); // Переход на главный экран
  };

  const handleModalConfirm = () => {
    setIsModalOpen(false);
    navigate('/'); // Переход на главный экран
  };

  const handleModalEdit = () => {
    // Здесь можно реализовать логику редактирования
    setIsModalOpen(false);
    // Например, вернуться к форме регистрации
    // navigate('/register');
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
      <RegistrationStep3Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onConfirm={handleModalConfirm}
        onEdit={handleModalEdit}
        skillTitle={registrationData?.skillName || ''}
        skillCategory={registrationData?.categoryId ? registrationData.categoryId.toString() : ''}
        skillDescription={registrationData?.description || ''}
      />
    </div>
  );
};

export default RegisterPage;
