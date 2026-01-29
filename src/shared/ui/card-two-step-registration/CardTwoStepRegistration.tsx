import React, { useState } from 'react';
import { TextInput } from '../textinput/TextInput';
import { Datepicker } from '../datepicker';
import { Button } from '../button';
import { Dropdown } from '../dropdown/Dropdown';
import styles from './CardTwoStepRegistration.module.css';
import Avatar from '../avatar/Avatar';
import avatarSrc from '../../assets/Icon+Add.png';
import { Multiselect } from '../multiselect';

/**
 * Интерфейс для элемента навыка (объединяет категорию и подкатегорию)
 * Используется для хранения выбранных пользователем навыков
 */
export interface SkillSelection {
  name: string;
  categoryId: number;
  subcategoryId: number;
}

/**
 * Основной интерфейс пропсов компонента регистрации
 * @property data - основные данные пользователя (имя, дата рождения и т.д.)
 * @property errors - объект с сообщениями об ошибках (например, для поля "хочу научиться")
 * @property onChange - функция для обновления данных (вызывается при изменении любого поля)
 * @property onBack - обработчик кнопки "Назад" (опционально)
 * @property onNext - обработчик кнопки "Далее" (опционально)
 */
export interface CardTwoStepRegistrationProps {
  data: {
    name?: string;
    birthDate?: string;
    gender?: string;
    idCity?: number;
    city?: string;
    wantToLearn?: SkillSelection[];
    avatarBase64?: string;
  };
  errors?: {
    name?: string;
    birthDate?: string;
    gender?: string;
    city?: string;
    wantToLearn?: string;
  };
  onChange: (data: Partial<CardTwoStepRegistrationProps['data']>) => void;
  onBlur?: (field: string) => void;
  onBack?: () => void;
  onNext?: () => void;
}

/**
 * Компонент двухэтапной формы регистрации
 * Отрисовка полей ввода (имя, дата, пол, город) и выбора навыков
 */
const CardTwoStepRegistration: React.FC<CardTwoStepRegistrationProps> = ({
  data,
  errors,
  onChange,
  onBlur,
  onBack,
  onNext,
}) => {
  // Состояние: выбранные категории навыков (хранятся как — id категорий)
  // Инициализируется из переданных данных (data.wantToLearn)
  const [selectedCategories, setSelectedCategories] = useState<number[]>(() => {
    const categories = (data.wantToLearn || [])
      .map(skill => skill.categoryId);
    return Array.from(new Set(categories));
  });

  const [selectedSubcategories, setSelectedSubcategories] = useState<number[]>(() => {
    // Если нет выбранных категорий — начальное состояние подкатегорий пустое
    if (selectedCategories.length === 0) {
      return [];
    }

    // Иначе берём подкатегории только из выбранных категорий
    const validSubcategories = (data.wantToLearn || [])
      .filter(skill => selectedCategories.includes(skill.categoryId))
      .map(skill => skill.subcategoryId);

    return Array.from(new Set(validSubcategories));
  });

  /**
   * Обработчик изменения имени
   * Вызывает onChange с обновлённым полем name
   * @param value - новое значение поля ввода
   */
  const handleNameChange = (value: string) => {
    onChange({ ...data, name: value });
  };

  /**
   * Обработчик изменения даты рождения
   * Форматирует дату в ISO-строку (YYYY-MM-DD) перед сохранением
   * @param date - объект Date или null
   */
  const handleBirthDateChange = (date: Date | null) => {
    if (date) {
      const formattedDate = date.toISOString().split('T')[0];
      onChange({ ...data, birthDate: formattedDate });
    } else {
      onChange({ ...data, birthDate: undefined });
    }
  };

  /**
   * Текущее значение даты рождения для Datepicker
   * Преобразует строку из data.birthDate в объект Date
   */
  const birthDateValue = data.birthDate ? new Date(data.birthDate + 'T00:00:00') : null;

  /**
   * Обработчик изменения пола
   * Обновляет поле gender в данных
   * @param value - выбранное значение из Dropdown
   */
  const handleGenderChange = (value: string) => {
    onChange({ ...data, gender: value });
  };

  /**
   * Обработчик изменения города
   * Обновляет поле city в данных
   * @param value - выбранное значение из Dropdown
   */
  const handleCityChange = (value: string, id: number) => {
    onChange({ 
      ...data,
      city: value,
      idCity: id
    });
  };

  /**
   * Обработчик изменения выбранных категорий навыков
   * 1. Обновляет состояние selectedCategories
   * 2. Фильтрует навыки: оставляет только те, чьи категории выбраны
   * 3. Передаёт обновлённый список wantToLearn через onChange
   * @param selectedCatValues - массив выбранных id категорий (в виде строк)
   */
  const handleCategoryChange = (ids: number[]) => {
    setSelectedCategories(ids);
    
    // При смене категорий обнуляем подкатегории
    setSelectedSubcategories([]);

    // Фильтруем навыки: оставляем только из выбранных категорий
    const filteredSkills = (data.wantToLearn || [])
      .filter(skill => ids.includes(skill.categoryId));

    onChange({ ...data, wantToLearn: filteredSkills });
  };

  /**
   * Обработчик изменения выбранных подкатегорий навыков
   * 1. Принимает массив строковых ключей формата "categoryId:subcategoryId" (например, "1:101")
   * 2. Фильтрует навыки из data.wantToLearn по выбранным ключам
   * 3. При наличии categoryId дополнительно проверяет соответствие категории
   * 4. Передаёт отфильтрованный список навыков в onChange для обновления состояния формы
   *
   *   представляющих выбранные пользователем подкатегории навыков
   *   (если указан, учитываются только навыки из этой категории)
   * @param value
   */

  const handleSubcategoryChange = (subcategoryIds: number[]) => {
    setSelectedSubcategories(subcategoryIds);

    // Если нет выбранных категорий — не создаём навыки
    if (selectedCategories.length === 0) {
      onChange({ ...data, wantToLearn: [] });
      return;
      }

    // Для каждой выбранной подкатегории находим её категорию
    const newSkills: SkillSelection[] = subcategoryIds.map((subcatId) => {
      // Находим категорию, к которой принадлежит подкатегория
      // (в данном контексте считаем, что все подкатегории относятся к одной категории)
      const categoryId = selectedCategories[0]; // берём первую выбранную категорию
      return {
        name: '', // имя навыка пока пустое
        categoryId,
        subcategoryId: subcatId,
      };
    });

    onChange({ ...data, wantToLearn: newSkills });
};

  /**
   * Рендеринг компонента
   * Возвращает форму регистрации с полями:
   * - аватар
   * - имя
   * - дата рождения + пол (в одной строке)
   * - город
   * - выбор навыков (категории + подкатегории)
   * - сообщение об ошибке (если есть)
   * - кнопки навигации ("Назад" / "Далее")
   */
  return (
    <div className={styles.registrationForm}>
      {/* Блок с аватаром пользователя */}
      <div className={styles.avatarWrapper}>
        <Avatar
          src={data.avatarBase64 ?? avatarSrc}
          alt={data.name || 'Пользователь'}
          className={styles.avatarImage}
          loading='lazy'
          decoding='async'
        />
      </div>

      {/* Поле ввода имени пользователя */}
      <div className={styles.inputGroup}>
        <TextInput
          type='text'
          label='Имя'
          placeholder='Введите ваше имя'
          value={data.name || ''}
          onChange={handleNameChange}
          onBlur={() => onBlur?.('name')}
          error={errors?.name}
        />
      </div>

      {/* Строка с двумя полями: дата рождения и пол */}
      <div className={styles.fieldsRow}>
        {/* Поле выбора даты рождения */}
        <div className={styles.inputGroup}>
          <Datepicker
            onChange={handleBirthDateChange}
            onBlur={() => onBlur?.('birthDate')}
            placeholder='дд.мм.гггг'
            label='Дата рождения'
            value={birthDateValue}
            error={errors?.birthDate}
          />
        </div>
        {/* Поле выбора пола */}
        <div className={styles.inputGroup}>
          <Dropdown
            label='Пол'            
            value={data.gender || ''}
            onChange={handleGenderChange}
            onBlur={() => onBlur?.('gender')}
            placeholder='Не указан'
            error={errors?.gender}
            optionsFromJSON='gender'
          />
        </div>
      </div>

      {/* Поле выбора города проживания */}
      <div className={styles.inputGroup}>
        <Dropdown
          label="Город"
          placeholder="Не указан"
          value={data.city || ''}
          onChange={(value) => handleCityChange(value, 0)}
          onBlur={() => onBlur?.('city')}
          error={errors?.city}
          optionsFromJSON="city"
        />
      </div>

      {/* Секция выбора навыков (категории и подкатегории) */}
      <div className={styles.skillsSection}>
        {/* Выбор категорий навыков */}
        <Multiselect
          label="Категория навыка"
          placeholder="Выберите категорию"
          selectedIds={selectedCategories} 
          onSelectionChange={handleCategoryChange} 
          categoriesUrl="/db/category.json"
        />

        {/* Выбор подкатегорий навыков (зависит от выбранных категорий) */}
        <Multiselect
          label="Подкатегория навыка"
          placeholder={
            selectedCategories.length > 0
              ? "Выберите подкатегорию"
              : "Сначала выберите категорию"
          }
          selectedIds={selectedSubcategories} 
          onSelectionChange={handleSubcategoryChange} 
          subcategoriesUrl="/db/subcategories.json"
          categoryId={
            selectedCategories.length > 0
              ? selectedCategories[0] 
              : undefined
          }
          disabled={selectedCategories.length === 0}
        />
      </div>

      {/* Вывод сообщения об ошибке для поля "хочу научиться" */}
      {errors?.wantToLearn && <span className={styles.errorMessage}>{errors.wantToLearn}</span>}

      {/* Контейнер с кнопками навигации */}
      {(onBack || onNext) && (
        <div className={styles.buttonContainer}>
          {/* Кнопка "Назад" — всегда отображается, но variant зависит от onBack */}
          <Button
            variant={'secondary'}
            children='Назад'
            size='content'
            onClick={onBack} // будет undefined, если onBack не передан
            disabled={!onBack} // блокирует кнопку, если обработчика нет
            className={styles.backButton}
          />

          {/* Кнопка "Далее" — аналогично */}
          <Button
            variant={'primary'}
            children='Продолжить'
            size='content'
            onClick={onNext}
            disabled={!onNext}
            className={styles.nextButton}
          />
        </div>
      )}
    </div>
  );
};

export { CardTwoStepRegistration };
export default CardTwoStepRegistration;
