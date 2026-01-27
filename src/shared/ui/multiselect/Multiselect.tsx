import React, { useState, useRef, useEffect } from 'react';
import { Checkbox, type CheckboxState } from '../checkbox';
import { Icon } from '../icons';
import styles from './Multiselect.module.scss';

export interface MultiselectProps {
  label?: string;
  placeholder?: string;
  selectedIds?: number[];
  onSelectionChange?: (ids: number[]) => void;
  categoriesUrl?: string; // /db/category.json

  subcategoriesUrl?: string; // /db/subcategories.json
  categoryId?: number | number[]; // Фильтр для подкатегорий
  className?: string;
  disabled?: boolean;
}

const Multiselect: React.FC<MultiselectProps> = ({
  label,
  placeholder = 'Выберите значение',
  selectedIds = [],
  onSelectionChange,
  categoriesUrl,
  subcategoriesUrl,
  categoryId,
  className = '',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState<{ id: number; label: string }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const load = async () => {
      let data: { id: number; label: string }[] = [];

      if (categoriesUrl) {
        const res = await fetch(categoriesUrl).then((r) => r.json());
        data = Array.isArray(res)
          ? res.map((cat: any) => ({
              id: cat.id,
              label: cat.name,
            }))
          : [];
      } else if (subcategoriesUrl) {
        const res = await fetch(subcategoriesUrl).then((r) => r.json());
        const all = Array.isArray(res) ? res : [];

        const categoryIds = Array.isArray(categoryId)
          ? categoryId
          : categoryId
            ? [categoryId]
            : null;

        const filtered = categoryIds
          ? all.filter((s: any) => categoryIds.includes(s.categoryId))
          : all;

        data = filtered.map((subcat: any) => ({
          id: subcat.id,
          cat_id: subcat.categoryId,
          label: subcat.name,
        }));
      }

      setItems(data);
    };

    load().catch(console.error);
  }, [categoriesUrl, subcategoriesUrl, categoryId]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOpen = () => {
    if (!disabled) setIsOpen(!isOpen);
  };

  const handleCheckboxChange = (id: number, newState: CheckboxState) => {
    if (newState === 'checked') {
      onSelectionChange?.([...selectedIds, id]);
    } else {
      onSelectionChange?.(selectedIds.filter((i) => i !== id));
    }
  };

  const displayText = selectedIds.length > 0 ? `Выбрано: ${selectedIds.length}` : placeholder;
  const hasValue = items.length > 0;

  return (
    <div className={`${styles.container} ${className}`} ref={containerRef}>
      {label && <div className={styles.label}>{label}</div>}
      <div
        className={`${styles.control} ${hasValue ? styles.hasValue : ''} ${disabled ? styles.disabled : ''} ${isOpen ? styles.isOpen : ''}`}
        onClick={toggleOpen}
      >
        <span>{displayText}</span>
        <Icon name={isOpen ? 'chevronUp' : 'chevronDown'} />
      </div>

      {isOpen && (
        <div className={`${styles.menu} ${styles.isOpen}`}>
          <div className={styles.menu__container}>
            {items.map((item) => (
              <div key={item.id} className={styles.item}>
                <Checkbox
                  state={selectedIds.includes(item.id) ? 'checked' : 'empty'}
                  onChange={(newState) => handleCheckboxChange(item.id, newState)}
                  label={item.label}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export { Multiselect };
export default Multiselect;
export class MultiselectOption {}
