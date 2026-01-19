import React from 'react';
import { HeaderLogin } from '../../shared/ui/header-login/HeaderLogin';
import StepsIndicator from '../../shared/ui/steps-indicator/StepsIndicator';
import { CardFirstStepRegistration } from '../../shared/ui/card-first-step-registration/CardFirstStepRegistration';
import { CardIllustration } from '../../shared/ui/card-illustration/CardIllustration';
import styles from './RegisterStepOne.module.css';

/**
 * Интерфейс пропсов для компонента RegisterStepOne
 * Описывает все входные параметры, необходимые для работы компонента
 */
interface RegisterStepOneProps {
  // Данные формы регистрации
  // Содержит текущие значения полей email и password
  formData: {
    email?: string;
    password?: string;
  };
  
  // Ошибки валидации
  // Хранит сообщения об ошибках для каждого из полей формы
  errors?: {
    email?: string;
    password?: string;
    confirmPassword?: string;
  };
  
  // Обработчики событий
  // Функция, вызываемая при клике по логотипу (опционально)
  onLogoClick?: () => void;
  
  // Функция, вызываемая при нажатии кнопки закрытия (опционально)
  onClose?: () => void;
  
  // Обязательный обработчик изменения данных формы
  // Принимает обновлённые данные (email и/или password) и должен их обработать
  onChange: (data: { email?: string; password?: string }) => void;
  
  // Обязательный обработчик перехода к следующему шагу регистрации
  // Вызывается при нажатии кнопки "Далее"
  onNext: () => void;
}

/**
 * Компонент страницы регистрации (первый шаг)
 * 
 * Состоит из трёх основных секций:
 * 1. Шапка с логотипом и кнопкой закрытия
 * 2. Индикатор шагов (показывает текущий шаг из трёх)
 * 3. Основной контент:
 *    - Левая колонка: форма ввода данных (email и пароль)
 *    - Правая колонка: иллюстрация с приветственным текстом
 *
 * @param {RegisterStepOneProps} props - Пропсы компонента
 * @returns {JSX.Element} Отрендеренная страница первого шага регистрации
 */
export const RegisterStepOne: React.FC<RegisterStepOneProps> = ({
  formData,
  errors,
  onLogoClick,
  onClose,
  onChange,
  onNext,
}) => {
  return (
    <div className={styles.page}>
      {/* Шапка с логотипом и кнопкой закрытия */}
      <HeaderLogin onLogoClick={onLogoClick} onClose={onClose} />
      
      {/* Контейнер для индикатора шагов */}
      <div className={styles.stepsContainer}>
        <StepsIndicator totalSteps={3} current={1} />
      </div>
      
      {/* Основной контейнер с двумя колонками */}
      <div className={styles.contentWrapper}>
        
        {/* Левая колонка: форма ввода данных */}
        <div className={styles.formBlock}>
          <CardFirstStepRegistration
            data={formData}           // Передаём текущие данные формы
            errors={errors}            // Передаём ошибки валидации
            onChange={onChange}        // Передаём обработчик изменения данных
            onNext={onNext}           // Передаём обработчик перехода к следующему шагу
          />
        </div>
        
        {/* Правая колонка: иллюстрация с текстом */}
        <div className={styles.illustrationBlock}>
          <CardIllustration
            image={{
              src: '/src/shared/assets/light-bulb.png',  // Путь к изображению
              alt: 'Иллюстрация: идея',                      // Альтернативный текст для доступности
              width: 300,                                  // Ширина изображения
              height: 300,                               // Высота изображения
            }}
            title="Добро пожаловать в SkillSwap!"             // Заголовок карточки
            description="Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми" // Описание карточки
            align="center"                                 // Выравнивание контента по центру
            spacing="normal"                               // Нормальный интервал между элементами
          />
        </div>
      </div>
    </div>
  );
};
