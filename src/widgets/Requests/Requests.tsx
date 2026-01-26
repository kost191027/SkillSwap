import React from 'react';
import SkillDescription from '../SkillDescription/SkillDescription';
import type { SkillDescriptionProps } from '../SkillDescription/SkillDescription';
import styles from './Requests.module.css';

/**
 * Пропсы компонента Requests
 * @param items - массив объектов с пропсами для каждой карточки навыка
 */
export interface RequestsProps {
  items: SkillDescriptionProps[]; // массив пропсов для каждой карточки
}

/**
 * Компонент Requests — контейнер для отображения списка карточек навыков
 * 
 * Отвечает за:
 * - рендеринг переданного списка карточек SkillDescription;
 * - применение общих стилей контейнера через CSS-модуль.
 *
 * @param props - объект пропсов компонента (RequestsProps)
 * @returns JSX-элемент с контейнером и списком карточек навыков
 */
const Requests: React.FC<RequestsProps> = ({ items }) => {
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

export default Requests;
