import React from 'react';
import { Button } from '../button';
import { TextInput } from '../textinput/TextInput';
import styles from './CardFirstStepRegistration.module.css';
import googleIcon from '../../assets/Google.png';
import appleIcon from '../../assets/Apple.png';

/**
 * Пропсы компонента CardFirstStepRegistration
 */
export interface CardFirstStepRegistrationProps {
  /** Данные формы (email и пароль) */
  data: {
    email?: string;
    password?: string;
  };

  /** Ошибки валидации полей формы */
  errors?: {
    email?: string; // Ошибка для поля email
    password?: string; // Ошибка для поля пароля
    confirmPassword?: string; // Ошибка для подтверждения пароля
  };

  /**
   * Колбэк для обновления данных формы
   * @param data - Обновлённые данные формы (email и/или password)
   */
  onChange: (data: { email?: string; password?: string }) => void;

  /** Колбэк для перехода к следующему шагу регистрации */
  onNext: () => void;

  onBlur?: (field: string) => void;
}

/**
 * Компонент первой ступени регистрации
 * Содержит:
 * - Кнопки входа через Google и Apple
 * - Форму ввода email и пароля
 * - Валидацию полей
 */
export const CardFirstStepRegistration: React.FC<CardFirstStepRegistrationProps> = ({
  data,
  errors,
  onChange,
  onNext,
  onBlur,
}) => {
  // Обработчик изменения поля email
  const handleEmailChange = (value: string) => {
    onChange({ ...data, email: value });
  };

  // Обработчик изменения поля пароля
  const handlePasswordChange = (value: string) => {
    onChange({ ...data, password: value });
  };

  // Обработчик нажатия кнопки "Продолжить с Google"
  const handleGoogleClick = () => {
    // TODO: реализовать логику входа через Google
  };

  // Обработчик нажатия кнопки "Продолжить с Apple"
  const handleAppleClick = () => {
    // TODO: реализовать логику входа через Apple
  };

  return (
    <div className={styles.container}>
      {/* Кнопка входа через Google */}
      {/* TODO: добавить параметр для цвета окантовки (#69735D)*/}
      <Button
        variant='secondary'
        size='full'
        onClick={handleGoogleClick}
        className={styles.socialButton}
      >
        <img src={googleIcon} alt='Google logo' style={{ width: 24, height: 24, marginRight: 0 }} />
        Продолжить с Google
      </Button>

      {/* Кнопка входа через Apple */}
      {/* TODO: добавить параметр для цвета окантовки (#69735D)*/}
      <Button
        variant='secondary'
        size='full'
        onClick={handleAppleClick}
        className={styles.socialButton}
      >
        <img src={appleIcon} alt='Apple logo' style={{ width: 24, height: 24, marginRight: 0 }} />
        Продолжить с Apple
      </Button>

      {/* Разделитель с текстом "или" */}
      <div className={styles.divider}>
        <span>или</span>
      </div>

      {/* Поле ввода email */}
      <div className={styles.formField}>
        <TextInput
          type='text'
          // TODO: добавить type="email"
          label='Email'
          placeholder='Введите email'
          value={data.email || ''}
          onChange={handleEmailChange}
          onBlur={() => onBlur?.('email')}
          className={errors?.email ? styles.errorInput : ''}
          aria-invalid={Boolean(errors?.email)}
          aria-errormessage={errors?.email ? 'email-error' : undefined}
          error={errors?.email}
        />
      </div>

      {/* Поле ввода пароля */}
      <div className={styles.formField}>
        <TextInput
          label='Пароль'
          placeholder='Придумайте надёжный пароль'
          type='password'
          value={data.password || ''}
          onChange={handlePasswordChange}
          onBlur={() => onBlur?.('password')}
          hint='Пароль должен содержать не менее 8 знаков, заглавную букву и спецсимвол'
          error={errors?.password || errors?.confirmPassword}
        />
        {!errors?.password &&
          data.password &&
          data.password.length >= 8 &&
          /[A-Z]/.test(data.password) &&
          /[!@#$%^&*(),.?":{}|<>]/.test(data.password) && (
            <span className={styles.successMessage}>Надёжный</span>
          )}
      </div>

      {/* Кнопка перехода к следующему шагу */}
      <Button
        variant='primary'
        children='Далее'
        size='full'
        onClick={onNext}
        className={styles.nextButton}
      />
    </div>
  );
};
