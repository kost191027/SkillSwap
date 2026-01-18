import React, { useState } from 'react';
import { Button } from '../button';
import { TextInput } from '../textinput/TextInput';
import { Icon } from '../icons';
import styles from './CardFirstStepRegistration.module.css';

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
    email?: string;        // Ошибка для поля email
    password?: string;    // Ошибка для поля пароля
    confirmPassword?: string; // Ошибка для подтверждения пароля
  };
  
  /** 
   * Колбэк для обновления данных формы
   * @param data - Обновлённые данные формы (email и/или password)
   */
  onChange: (data: { email?: string; password?: string }) => void;
  
  /** Колбэк для перехода к следующему шагу регистрации */
  onNext: () => void;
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
      <Button
        variant="secondary"
        children="Продолжить с Google"
        size="full"                
        onClick={handleGoogleClick}
        className={styles.socialButton}
        // TODO: добавить иконку Google слева
        // TODO: добавить параметр для цвета окантовки (#69735D)
      />
      
      {/* Кнопка входа через Apple */}
      <Button
        variant="secondary"
        children="Продолжить с Apple"
        size="full"         
        onClick={handleAppleClick}
        className={styles.socialButton}
        // TODO: добавить иконку Apple слева
        // TODO: добавить параметр для цвета окантовки (#69735D)
      />

      {/* Разделитель с текстом "или" */}
      <div className={styles.divider}>
        <span>или</span>
      </div>

      {/* Поле ввода email */}
      <div className={styles.formField}>
        <TextInput
          type="text" 
					// TODO: добавить type="email"
          label="Email"
          placeholder="Введите email"
          value={data.email || ''}
          onChange={handleEmailChange}
          className={errors?.email ? styles.errorInput : ''}
          aria-invalid={Boolean(errors?.email)}
          aria-errormessage={errors?.email ? 'email-error' : undefined}
        />
        {/* Сообщение об ошибке для email */}
        {errors?.email && (
          <span className={styles.errorMessage}>{errors.email}</span>
        )}
      </div>

      {/* Поле ввода пароля */}
      <div className={styles.formField}>
        <TextInput
          label="Пароль"
          placeholder="Придумайте надёжный пароль"
          type="password"
          value={data.password || ''}
          onChange={handlePasswordChange}          
          hint="Пароль должен содержать не менее 8 знаков"
          error={errors?.password || errors?.confirmPassword}
        />
      </div>

      {/* Кнопка перехода к следующему шагу */}
      <Button
        variant="primary"
        children="Далее"
        size="full"        
        onClick={onNext}
        className={styles.nextButton}
      />
    </div>
  );
};
