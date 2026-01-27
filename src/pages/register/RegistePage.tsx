import React, { useEffect, useRef } from 'react';
import RegistrationWizard from '../../widgets/RegistrationWizard/RegistrationWizard';
import type { RegistrationData } from '../../widgets/RegistrationWizard/RegistrationWizard';
import { useNavigate } from 'react-router-dom';
import styles from './RegisterPage.module.css'; 

export interface RegisterPageProps {
  onLogoClick?: () => void;
  onClose?: () => void;
  onSubmit?: (data: RegistrationData) => void;
  isOpen?: boolean;
}

const RegisterPage: React.FC<RegisterPageProps> = ({
  onLogoClick,
  onClose,
  onSubmit,
  isOpen = true,
}) => {
  const navigate = useNavigate();
  const modalRef = useRef<HTMLDivElement>(null);

  // Блокируем скролл
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto'; // Сброс при удалении компонента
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
  const handleClose = onClose || (() => navigate('/')); // Оставляем fallback

  const handleRegistrationSubmit = onSubmit || ((data: RegistrationData) => {
    console.log('Данные регистрации получены:', data);
    alert('Регистрация завершена! Данные отправлены.');
    navigate('/');
  });

  if (!isOpen) return null;

  return (
    <div
      className={styles.registerPageModal}
      role="dialog"
      aria-modal="true"
      ref={modalRef}
      tabIndex={-1} // Для фокусировки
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
    </div>
  );
};

export default RegisterPage;
