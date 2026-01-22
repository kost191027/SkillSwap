import React, { useState, useMemo } from 'react';
import { TextInput } from '../textinput/TextInput';
import { Datepicker } from '../datepicker';
import { Multiselect } from '../multiselect';
import { Button } from '../button';
import { Dropdown } from '../dropdown/Dropdown';
import styles from './CardTwoStepRegistration.module.css';
import avatarSrc from '../../assets/Icon+Add.png';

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
    city?: string;
    wantToLearn?: SkillSelection[];
    avatarBase64?: string;
  };
  errors?: {
    wantToLearn?: string;
  };
  onChange: (data: Partial<CardTwoStepRegistrationProps['data']>) => void;
  onBack?: () => void;
  onNext?: () => void;
}

// Заглушка: список доступных полов для Dropdown
const mockGenders = [
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
  { value: 'not_specified', label: 'Не указан' }
];

// Заглушка: список городов для Dropdown
const mockCities = [
  { value: 'moscow', label: 'Москва' },
  { value: 'spb', label: 'Санкт-Петербург' },
  { value: 'kazan', label: 'Казань' },
  { value: 'ekb', label: 'Екатеринбург' },
  { value: 'novosibirsk', label: 'Новосибирск' },
  { value: 'nizhny', label: 'Нижний Новгород' },
  { value: 'samara', label: 'Самара' },
  { value: 'rostov', label: 'Ростов-на-Дону' },
  { value: 'ufa', label: 'Уфа' },
  { value: 'other', label: 'Другой' },
];

/**
 * Компонент двухэтапной формы регистрации
 * Отрисовка полей ввода (имя, дата, пол, город) и выбора навыков
 */
const CardTwoStepRegistration: React.FC<CardTwoStepRegistrationProps> = ({
  data,
  errors,
  onChange,
  onBack,
  onNext,
}) => {
  // Состояние: выбранные категории навыков (хранятся как строки — id категорий)
  // Инициализируется из переданных данных (data.wantToLearn)
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    return Array.from(new Set(
      (data.wantToLearn || []).map(skill => skill.categoryId.toString())
    ));
  });

  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>(() => {
    return Array.from(new Set(
      (data.wantToLearn || []).map(skill => skill.subcategoryId.toString())
    ));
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
  const birthDateValue = data.birthDate
    ? new Date(data.birthDate + 'T00:00:00')
    : null;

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
  const handleCityChange = (value: string) => {
    onChange({ ...data, city: value });
  };

  /**
   * Обработчик изменения выбранных категорий навыков
   * 1. Обновляет состояние selectedCategories
   * 2. Фильтрует навыки: оставляет только те, чьи категории выбраны
   * 3. Передаёт обновлённый список wantToLearn через onChange
   * @param selectedCatValues - массив выбранных id категорий (в виде строк)
   */
  const handleCategoryChange = (selectedCatValues: string[]) => {
    setSelectedCategories(selectedCatValues);
    
    const filteredSkills = (data.wantToLearn || []).filter(skill =>
      selectedCatValues.includes(skill.categoryId.toString())
    );
    
    onChange({ ...data, wantToLearn: filteredSkills });
  };

  /**
   * Обработчик изменения выбранных подкатегорий навыков
   * 1. Принимает массив строковых ключей формата "categoryId:subcategoryId" (например, "1:101")
   * 2. Фильтрует навыки из data.wantToLearn по выбранным ключам
   * 3. При наличии categoryId дополнительно проверяет соответствие категории
   * 4. Передаёт отфильтрованный список навыков в onChange для обновления состояния формы
   * 
   * @param selectedSubcatValues - массив строковых идентификаторов вида "categoryId:subcategoryId",
   *   представляющих выбранные пользователем подкатегории навыков
   * @param categoryId - опциональный идентификатор категории для дополнительной фильтрации
   *   (если указан, учитываются только навыки из этой категории)
   */

  const handleSubcategoryChange = (
    selectedSubcatValues: string[],
    categoryId: number | undefined
  ) => {
    setSelectedSubcategories(selectedSubcatValues);

    // Преобразуем выбранные ключи в формат "categoryId:subcategoryId"
    const selectedKeysSet = new Set(selectedSubcatValues);

    // Фильтруем навыки из data.wantToLearn:
    // - проверяем соответствие ключа "categoryId:subcategoryId"
    // - если categoryId задан, дополнительно проверяем совпадение categoryId
    const selections: SkillSelection[] = (data.wantToLearn || [])
      .filter((skill) => {
        const key = `${skill.categoryId}:${skill.subcategoryId}`;
          
        // Проверяем, что ключ есть в выбранных
        if (!selectedKeysSet.has(key)) {
          return false;
        }

        // Если categoryId задан, проверяем совпадение
        if (categoryId !== undefined && skill.categoryId !== categoryId) {
          return false;
        }

        return true;
      });

    onChange({ ...data, wantToLearn: selections });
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
        <img
          src={avatarSrc}
          alt={data.name || 'Пользователь'}
          className={styles.avatarImage}
        />
      </div>

      {/* Поле ввода имени пользователя */}
      <div className={styles.inputGroup}>
        <TextInput
          type="text"
          label="Имя"
          placeholder="Введите ваше имя"
          value={data.name || ''}
          onChange={handleNameChange}          
        />
      </div>

      {/* Строка с двумя полями: дата рождения и пол */}
      <div className={styles.fieldsRow}>
        {/* Поле выбора даты рождения */}
        <div className={styles.inputGroup}>
          <Datepicker
            onChange={handleBirthDateChange}
            placeholder="дд.мм.гггг"
            label="Дата рождения"
            value={birthDateValue}
          />
        </div>
        {/* Поле выбора пола */}
        <div className={styles.inputGroup}>
          <Dropdown
            label="Пол"
            options={mockGenders}
            value={data.gender || ''}
            onChange={handleGenderChange}
            placeholder="Не указан"
          />
        </div>
      </div>

      {/* Поле выбора города проживания */}
      <div className={styles.inputGroup}>
        <Dropdown
          label="Город"
          placeholder="Не указан"
          value={data.city || ''}
          onChange={handleCityChange}
          options={mockCities}
        />
      </div>

      {/* Секция выбора навыков (категории и подкатегории) */}
      <div className={styles.skillsSection}>
        {/* Выбор категорий навыков */}
        <Multiselect
          label="Категория навыка"
          placeholder="Выберите категорию"
          selectedIds={selectedCategories.map(Number)}
          onSelectionChange={(ids) =>
            handleCategoryChange(ids.map(String))
          }
          categoriesUrl="/db/categories.json"
        />

        {/* Выбор подкатегорий навыков (зависит от выбранных категорий) */}
        <Multiselect
          label="Подкатегория навыка"
          placeholder={
            selectedCategories.length > 0
              ? "Выберите подкатегорию"
              : "Сначала выберите категорию"
          }
          selectedIds={selectedSubcategories.map(Number)}
          onSelectionChange={(ids) => {
            // Получаем актуальный categoryId из первой Multiselect
            const currentCategoryId = selectedCategories.length > 0
              ? parseInt(selectedCategories[0])
              : undefined;

            handleSubcategoryChange(
              ids.map(String), // преобразуем в строки
              currentCategoryId   // передаём categoryId
            );
          }}
          skillsUrl="/db/skills.json"
          categoryId={
            selectedCategories.length > 0
              ? parseInt(selectedCategories[0]) // передаём числовой ID
              : undefined
          }
          disabled={selectedCategories.length === 0}
        />
      </div>

      {/* Вывод сообщения об ошибке для поля "хочу научиться" */}
      {errors?.wantToLearn && (
        <span className={styles.errorMessage}>
          {errors.wantToLearn}
        </span>
      )}

      {/* Контейнер с кнопками навигации */}
      {(onBack || onNext) && (
        <div className={styles.buttonContainer}>        
          {/* Кнопка "Назад" — всегда отображается, но variant зависит от onBack */}
          <Button
            variant={onBack ? 'primary' : 'secondary'}
            children="Назад"
            size="content"
            onClick={onBack}          // будет undefined, если onBack не передан
            disabled={!onBack}         // блокирует кнопку, если обработчика нет
            className={styles.backButton}
          />

          {/* Кнопка "Далее" — аналогично */}
          <Button
            variant={onNext ? 'primary' : 'secondary'}
            children="Далее"
            size="content"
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
