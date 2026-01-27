import React, { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/providers/store';
import RegistrationWizard from '../../widgets/RegistrationWizard/RegistrationWizard';
import type { RegistrationData } from '../../widgets/RegistrationWizard/RegistrationWizard';
import { useNavigate } from 'react-router-dom';
import styles from './RegisterPage.module.css';

import { addUser, clearUsersError } from '../../entities/user/model';
import type { User, City, Skill, Subcategory } from '../../api/types';


export interface RegisterPageProps {
  onLogoClick?: () => void;
  onClose?: () => void;
  isOpen?: boolean;
}

const RegisterPage: React.FC<RegisterPageProps> = ({
  onLogoClick,
  onClose,
  isOpen = true,
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const modalRef = useRef<HTMLDivElement>(null);

  // Получаем ошибку из Redux
  const error = useAppSelector((state) => state.users.error);

  // Блокируем скролл при открытом модальном окне
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  // Закрытие по клику вне модального окна
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.currentTarget === e.target) {
      onClose?.();
    }
  };

  // Закрытие по Esc
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose?.();
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  // Фокусируем модальное окно при открытии
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  const handleLogoClick = onLogoClick || (() => navigate('/'));
  const handleClose = onClose || (() => navigate('/'));

  // Обработчик submit с сохранением в Redux
  const handleRegistrationSubmit = (data: RegistrationData) => {
    // Формируем payload для addUser
    const newUserPayload = {
      profile: {
        avatarUrl: data.avatarBase64 || '',
        name: data.name || '',
        dateOfBirth: data.birthDate || '',
        age: '', // Пока пустое — можно добавить в RegistrationData, если нужно
        gender: data.gender || '',
        location: {
          id: 0, // Временный ID — замените на реальный, если доступен
          name: data.city || '',
        } as City,
        email: data.email || '',
        password: data.password || '',
        about: data.description || '',
        greeting: '', // Можно взять из data, если есть поле
        skillCanTeach: {
          id: 0, // Временный ID
          subcategoryId: data.subcategoryId || 0,
          name: data.skillName || '',
          description: data.description || '',
        } as Skill,
        images: data.imagesBase64 ? [data.imagesBase64] : [],
        subcategoriesWantToLearn: (data.wantToLearn || []).map(item => ({
          id: 0, // Временный ID
          name: item.name || '',
          categoryId: item.categoryId || 0,
        })) as Subcategory[],
        liked: 0,
        likedUserIds: [],
      },
      email: data.email || '',
      password: data.password || '',
    };

    // Отправляем действие в Redux
    dispatch(addUser(newUserPayload));


    // Если ошибки нет — считаем регистрацию успешной
    if (!error) {
      console.log('Регистрация успешна:', data);
      alert('Регистрация завершена! Данные сохранены.');
      navigate('/');
    }
  };

  // Очищаем ошибку при изменении email/пароля
  useEffect(() => {
    if (error) {
      dispatch(clearUsersError());
    }
  }, [error, dispatch]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.registerPageModal}
      role="dialog"
      aria-modal="true"
      ref={modalRef}
      tabIndex={-1}
    >
      <div
        className={styles.modalOverlay}
        onClick={handleOverlayClick}
      />
      <div className={styles.modalContent}>
        <RegistrationWizard
          onLogoClick={handleLogoClick}
          onClose={handleClose}
          onSubmit={handleRegistrationSubmit}
        />
      </div>
      {/* Показываем ошибку, если есть */}
      {error && (
        <div className={styles.errorMessage}>
          Ошибка: {error}
        </div>
      )}
    </div>
  );
};

export default RegisterPage;
