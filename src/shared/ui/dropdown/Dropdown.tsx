import React, { useState, useRef, useMemo, useEffect } from 'react';
import { Icon } from '../icons';
import styles from './Dropdown.module.scss';

import categoryData from '../../../../public/db/category.json';
import subcategoryData from '../../../../public/db/subcategories.json';
import skillData from '../../../../public/db/skills.json';

export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps {
  label?: string;
  options?: DropdownOption[];
  optionsFromJSON?: 'category' | 'subcategory' | 'skill';
  optionsFromJSONFilterId?: number;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  isSearchable?: boolean;
  className?: string;
  disabled?: boolean;
}

const Dropdown: React.FC<DropdownProps> = ({
  label,
  options = [],
  optionsFromJSON,
  optionsFromJSONFilterId,
  value,
  onChange,
  placeholder = 'Выберите значение',
  isSearchable = false,
  className = '',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const internalOptions = useMemo<DropdownOption[]>(() => {
    if (!optionsFromJSON) {
      return options;
    }

    let sourceData: any[] = [];
    let filtered: any[] = [];

    switch (optionsFromJSON) {
      case 'category':
        sourceData = categoryData;
        filtered = sourceData;
        break;

      case 'subcategory':
        sourceData = subcategoryData;
        if (optionsFromJSONFilterId !== undefined) {
          filtered = sourceData.filter((item) => item.categoryId === optionsFromJSONFilterId);
        } else {
          filtered = [];
        }
        break;

      case 'skill':
        sourceData = skillData;
        // Если фильтр не задан — НЕ показываем ничего
        if (optionsFromJSONFilterId !== undefined) {
          filtered = sourceData.filter((item) => item.subcategoryId === optionsFromJSONFilterId);
        } else {
          filtered = [];
        }
        break;

      default:
        filtered = [];
    }

    return filtered.map((item) => ({
      value: String(item.id),
      label: item.name,
    }));
  }, [optionsFromJSON, optionsFromJSONFilterId, options]);

  const selectedOption = internalOptions.find((opt) => opt.value === value);
  const filteredOptions = isSearchable
    ? internalOptions.filter((opt) => opt.label.toLowerCase().includes(inputValue.toLowerCase()))
    : internalOptions;

  useEffect(() => {
    if (selectedOption && isSearchable) {
      setInputValue(selectedOption.label);
    } else if (!value && isSearchable) {
      setInputValue('');
    }
  }, [value, selectedOption, isSearchable]);

  const handleSelect = (option: DropdownOption) => {
    onChange?.(option.value);
    setIsOpen(false);
    if (isSearchable) {
      setInputValue(option.label);
    }
  };

  const handleInputClick = () => {
    if (disabled) return;
    setIsOpen(!isOpen);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    setIsOpen(true);
    if (!val) {
      onChange?.('');
    }
  };

  const handleClear = () => {
    setInputValue('');
    onChange?.('');
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`${styles.dropdown} ${className}`} ref={dropdownRef}>
      {label && <label className={styles.label}>{label}</label>}
      <div
        className={`${styles.control} ${disabled ? styles.disabled : ''} ${isOpen ? styles.isOpen : ''}`}
        onClick={handleInputClick}
      >
        {isSearchable ? (
          <input
            type='text'
            value={inputValue}
            onChange={handleInputChange}
            placeholder={placeholder}
            className={styles.input}
            disabled={disabled}
            readOnly={!isSearchable}
          />
        ) : (
          <div className={styles.display}>
            <span className={!selectedOption ? styles.placeholder : undefined}>
              {selectedOption?.label || placeholder}
            </span>
          </div>
        )}
        <div className={styles.icons}>
          {isSearchable && inputValue && (
            <button
              type='button'
              className={styles.clearButton}
              onClick={(e) => {
                e.stopPropagation();
                handleClear();
              }}
              aria-label='Очистить'
            >
              <Icon name='cross' className={styles.clearIcon} />
            </button>
          )}
          <Icon name={isOpen ? 'chevronUp' : 'chevronDown'} className={styles.arrowIcon} />
        </div>
      </div>
      {isOpen && (
        <div className={`${styles.menu} ${styles.isOpen}`}>
          <div className={styles.options}>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  className={`${styles.option} ${option.value === value ? styles.selected : ''}`}
                  onClick={() => handleSelect(option)}
                >
                  {option.label}
                </div>
              ))
            ) : (
              <div className={styles.noResults}>Ничего не найдено</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export { Dropdown };
export default Dropdown;
