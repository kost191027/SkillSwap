import React from 'react';
import SkillDescription from '../SkillDescription/SkillDescription';
import type { SkillDescriptionProps } from '../SkillDescription/SkillDescription';
import styles from './UserRequests.module.css';

/**
 * Пропсы компонента UserRequests
 * @param items - массив объектов с пропсами для каждой карточки навыка
 */
export interface UserRequestsProps {
  items: SkillDescriptionProps[]; // массив пропсов для каждой карточки
}

/**
 * Компонент UserRequests — контейнер для отображения списка карточек навыков
 *
 * Отвечает за:
 * - рендеринг переданного списка карточек SkillDescription;
 * - применение общих стилей контейнера через CSS-модуль.
 *
 * @param props - объект пропсов компонента (UserRequestsProps)
 * @returns JSX-элемент с контейнером и списком карточек навыков
 */
const UserRequests: React.FC<UserRequestsProps> = ({ items }) => {
  return (
    <div className={styles.requestsContainer}>
      {/* 
        Рендерим каждую карточку навыка из массива items
        - используем map для преобразования массива в JSX-элементы;
        - key задаётся по уникальному ID навыка (требуется React для оптимизации);
        - все пропсы из itemProps передаются в компонент SkillDescription через spread.
      */}
      {items.map((itemProps) => (
        <SkillDescription
          key={itemProps.skill.id} // Уникальный ключ по ID навыка
          {...itemProps} // Передача всех пропсов в карточку
        />
      ))}
    </div>
  );
};

export default UserRequests;
