import { useMemo, useState } from 'react';
import styles from './FiltersPanel.module.scss';
import SvgCross from '../../shared/ui/icons/svg/Cross';
import { FilterTree } from '../../shared/ui/filter-tree/FilterTree';
import { RadioButton } from '../../shared/ui/radio/RadioButton';

type SkillType = 'all' | 'learn' | 'teach';
type Gender = 'all' | 'male' | 'female';

type SelectedItem = {
  id: number;
  name: string;
};

function FiltersPanel() {
  // локальное состояние (заглушки)
  const [skillType, setSkillType] = useState<SkillType>('all');
  const [gender, setGender] = useState<Gender>('all');

  const [selectedSkills, setSelectedSkills] = useState<SelectedItem[]>([]);
  const [selectedCities, setSelectedCities] = useState<SelectedItem[]>([]);

  const [resetCounter, setResetCounter] = useState(0);

  // опции
  const skillVariants = [
    { label: 'Всё', value: 'all' },
    { label: 'Хочу научиться', value: 'learn' },
    { label: 'Могу научить', value: 'teach' },
  ];

  const genderVariants = [
    { label: 'Не имеет значения', value: 'all' },
    { label: 'Мужской', value: 'male' },
    { label: 'Женский', value: 'female' },
  ];

  // сброс фильтров
  const handleResetFilters = () => {
    setSkillType('all');
    setGender('all');
    setSelectedSkills([]);
    setSelectedCities([]);

    setResetCounter((c) => c + 1);
  };

  // Подсчёт активных фильтров
  const activeFiltersCount = useMemo(() => {
    let count = 0;

    count += selectedSkills.length;
    count += selectedCities.length;

    if (skillType !== 'all') count += 1;

    if (gender !== 'all') count += 1;

    return count;
  }, [selectedSkills, selectedCities, skillType, gender]);

  const hasActiveFilters = activeFiltersCount > 0;

  return (
    <aside className={styles.filters}>
      <div className={styles['filtersHeaderRow']}>
        <h2 className={styles.filtersHeader}>
          Фильтры
          <span
            className={`${styles.filtersCounter} ${hasActiveFilters ? styles['filtersCounterVisible'] : ''}`}
          >
            {` (${activeFiltersCount})`}
          </span>
        </h2>
        <button
          type='button'
          className={`${styles['filtersResetBtn']} ${hasActiveFilters ? styles['filtersResetBtnVisible'] : ''}`}
          onClick={handleResetFilters}
          aria-hidden={!hasActiveFilters}
          tabIndex={hasActiveFilters ? 0 : -1}
        >
          Сбросить
          <SvgCross className={styles['filtersResetIcon']} />
        </button>
      </div>
      <div className={styles.filtersContent}>
        {/* Тип навыка */}
        <section className={styles.filtersSection}>
          {skillVariants.map((option) => (
            <RadioButton
              key={option.value}
              value={option.value}
              label={option.label}
              checked={skillType === option.value}
              onChange={(value) => setSkillType(value as SkillType)}
            />
          ))}
        </section>

        {/* Навыки (TreeView) */}
        <section className={styles.filtersSection}>
          <h3 className={styles.filtersSubheader}>Навыки</h3>

          <FilterTree
            resetKey={resetCounter}
            categoryUrl='/db/category.json'
            subcategoriesUrl='/db/subcategories.json'
            maxVisible={6}
            showAllText='Все категории'
            collapseText='Скрыть'
            onSelectionChange={(selected) => {
              setSelectedSkills(selected);
            }}
          />
        </section>

        {/* Пол */}
        <section className={styles.filtersSection}>
          <h3 className={styles.filtersSubheader}>Пол автора</h3>

          {genderVariants.map((option) => (
            <RadioButton
              key={option.value}
              value={option.value}
              label={option.label}
              checked={gender === option.value}
              onChange={(value) => setGender(value as Gender)}
            />
          ))}
        </section>

        {/* Города (ListView) */}
        <section className={styles.filtersSection}>
          <h3 className={styles.filtersSubheader}>Город</h3>

          <FilterTree
            resetKey={resetCounter}
            url='/db/city.json'
            maxVisible={5}
            showAllText='Все города'
            collapseText='Скрыть'
            onSelectionChange={(selected) => {
              setSelectedCities(selected);
            }}
          />
        </section>
      </div>
    </aside>
  );
}

export default FiltersPanel;
