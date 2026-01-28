import React, { useState } from 'react';
import { TextInput } from '../textinput/TextInput';
import { TextArea } from '../textarea';
import { Dropdown } from '../dropdown';
import { Button } from '../button';
import { Upload } from '../upload';
import styles from './CardThreeStepRegistration.module.css';

// Интерфейс пропсов компонента
export interface CardThreeStepRegistrationProps {
  data: {
    skillName?: string;
    categoryId?: number;
    subcategoryId?: number;
    description?: string;
    image?: string; // objectURL для превью изображения в интерфейсе
    imagesBase64?: string; // строка в формате base64 для сохранения в Redux-сторе
  };
  errors?: {
    skillName?: string;
    categoryId?: string;
    description?: string;
    canTeach?: string;
  };
  onChange: (data: Partial<CardThreeStepRegistrationProps['data']>) => void;
  onBlur?: (field: string) => void;
  onBack?: () => void;
  onNext?: () => void;
}

// Основной компонент формы регистрации в три шага
export const CardThreeStepRegistration: React.FC<CardThreeStepRegistrationProps> = ({
  data,
  errors,
  onChange,
  onBlur,
  onBack,
  onNext,
}) => {
  // Состояние для хранения выбранной категории ID
  const [selectedCategories, setSelectedCategories] = useState<string>(
    data.categoryId != null ? data.categoryId.toString() : ''
  );

  // Состояние для хранения выбранной подкатегории ID
  const [selectedSubcategories, setSelectedSubcategories] = useState<string>(
    data.subcategoryId != null ? data.subcategoryId.toString() : ''
  );

  // Обработчик изменения выбранных категорий
  // При изменении сбрасывает подкатегорию, т.к. она зависит от выбранной категории
  const handleCategoryChange = (ids: string) => {
    setSelectedCategories(ids);
    
    const categoryId: number = Number(ids);

    onChange({
      ...data,
      categoryId,
      subcategoryId: undefined, // сбрасываем подкатегорию при смене категорий
    });
  };

  // Обработчик изменения выбранных подкатегорий
  const handleSubcategoryChange = (ids: string) => {
    setSelectedSubcategories(ids);

    // Сохраняем ID подкатегории, только если выбрана ровно одна    
    const subcategoryId: number = Number(ids);

    onChange({ ...data, subcategoryId });
  };

  // Обработчик загрузки/удаления файла изображения
  const handleUploadChange = (file: File | null) => {
    if (file === null) {
      // Если файл удалён — очищаем поля image и imagesBase64
      onChange({
        ...data,
        image: undefined,
        imagesBase64: undefined,
      });
      return;
    }

    // Создаём objectURL для отображения превью загруженного изображения
    const imageUrl = URL.createObjectURL(file);

    // Функция для конвертации файла в формат base64
    const fileToBase64 = (file: File): Promise<string> => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file); // читаем файл как Data URL
        reader.onload = () => resolve(reader.result as string); // при успешном чтении — возвращаем результат
        reader.onerror = (error) => reject(error); // при ошибке — передаём ошибку
      });
    };

    // Конвертируем файл в base64 и обновляем данные формы
    fileToBase64(file)
      .then((base64) => {
        onChange({
          ...data,
          image: imageUrl, // сохраняем URL для превью
          imagesBase64: base64, // сохраняем base64 для бэкенда/Redux
        });
      })
      .catch((err) => {
        console.error('Ошибка при конвертации файла в base64:', err);
        // Если конвертация не удалась — сохраняем только URL для превью
        onChange({
          ...data,
          image: imageUrl,
          imagesBase64: undefined,
        });
      });
  };

  return (
    <div className={styles.registrationForm}>
      {/* Поле для ввода названия навыка */}
      <div className={styles.inputGroup}>
        <TextInput
          placeholder='Введите название вашего навыка'
          value={data.skillName || ''}
          onChange={(val) => onChange({ skillName: val })}
          onBlur={() => onBlur?.('skillName')}
          type='text'
          label='Название навыка'
          error={errors?.skillName}
        />
      </div>

      {/* Выборка категории навыка */}
      <div className={styles.inputGroup}>
        <Dropdown
          label='Категория навыка'
          placeholder='Выберите категорию навыка'
          optionsFromJSON='category'       
          value={selectedCategories || ''}   
          onChange={handleCategoryChange}          
        />
      </div>

      {/* Выборка подкатегории навыка (доступна только при выбранной одной категории) */}
      <div className={styles.inputGroup}>
        <Dropdown
          label='Подкатегория навыка'
          placeholder={selectedCategories ? 'Выберите подкатегорию' : 'Сначала выберите категорию'}         
          optionsFromJSON='subcategory'
          optionsFromJSONFilterId={selectedCategories ? Number(selectedCategories) : undefined}
          value={selectedSubcategories || ''}
          onChange={handleSubcategoryChange}
          disabled={!selectedCategories}          

        />
      </div>

      {/* Отображение ошибки валидации, если есть */}
      {errors?.canTeach && <span className={styles.errorMessage}>{errors.canTeach}</span>}

      {/* Поле для описания навыка */}
      <div className={styles.inputGroup}>
        <TextArea
          label='Описание'
          placeholder='Коротко опишите, чему можете научить'
          value={data.description || ''}
          onChange={(val: string) => onChange({ description: val })}
          onBlur={() => onBlur?.('description')}
          error={errors?.description}
        />
      </div>

      {/* Загрузка изображения навыка */}
      <div className={styles.inputGroup}>
        <div className={styles.uploadContainer}>
          <Upload
            mode='image'
            onChange={handleUploadChange}
          />
        </div>
      </div>

      {/* Контейнер с кнопками навигации (Назад/Далее) */}
      {(onBack || onNext) && (
        <div className={styles.buttonContainer}>
          {/* Кнопка "Назад" */}
          <Button
            variant={'secondary'}
            children='Назад'
            size='content'
            onClick={onBack} // клик вызывает onBack
            disabled={!onBack} // отключается, если onBack не передан
            className={styles.backButton}
          />

          {/* Кнопка "Далее" */}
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
