import React, { useState, useRef, useEffect } from 'react';
import { Checkbox, type CheckboxState } from '../checkbox';
import { Icon } from '../icons';
import styles from './Multiselect.module.scss';

export interface MultiselectProps {
  label?: string;
  placeholder?: string;
  selectedIds?: number[];
  onSelectionChange?: (ids: number[]) => void;
  categoriesUrl?: string; // { categories: { id, name }[] }

  skillsUrl?: string; // { skills: { subcategoryId, subcategory, categoryId }[] }
  categoryId?: number; // Фильтр для подкатегорий
  className?: string;
  disabled?: boolean;
}

const Multiselect: React.FC<MultiselectProps> = ({
  label,
  placeholder = 'Выберите значение',
  selectedIds = [],
  onSelectionChange,
  categoriesUrl,
  skillsUrl,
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
        data = (res.categories || []).map((cat: any) => ({
          id: cat.id,
          label: cat.name,
        }));
      } else if (skillsUrl) {
        const res = await fetch(skillsUrl).then((r) => r.json());
        const all = res.skills || [];
        const filtered = categoryId ? all.filter((s: any) => s.categoryId === categoryId) : all;
        // Уникальные подкатегории
        const seen = new Set<number>();
        data = filtered
          .filter((s: any) => {
            if (seen.has(s.subcategoryId)) return false;
            seen.add(s.subcategoryId);
            return true;
          })
          .map((s: any) => ({
            id: s.subcategoryId,
            label: s.subcategory,
          }));
      }

      setItems(data);
    };

    load().catch(console.error);
  }, [categoriesUrl, skillsUrl, categoryId]);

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
        className={`${styles.control} ${hasValue ? styles.hasValue : ''} ${disabled ? styles.disabled : ''}`}
        onClick={toggleOpen}
      >
        <span>{displayText}</span>
        <Icon name={isOpen ? 'chevronUp' : 'chevronDown'} />
      </div>

      {isOpen && (
        <div className={styles.menu}>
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
