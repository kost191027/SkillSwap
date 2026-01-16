import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '../icons';
import styles from './Dropdown.module.scss';

export interface DropdownOption {
    value: string;
    label: string;
}

export interface DropdownProps {
    label?: string;
    options: DropdownOption[];
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    isSearchable?: boolean;
    className?: string;
    disabled?: boolean;
}

const Dropdown: React.FC<DropdownProps> = ({
                                               label,
                                               options,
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

    const selectedOption = options.find((opt) => opt.value === value);

    const filteredOptions = isSearchable
        ? options.filter((opt) =>
            opt.label.toLowerCase().includes(inputValue.toLowerCase())
        )
        : options;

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
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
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
                className={`${styles.control} ${disabled ? styles.disabled : ''}`}
                onClick={handleInputClick}
            >
                {isSearchable ? (
                    <input
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        placeholder={placeholder}
                        className={styles.input}
                        disabled={disabled}
                        readOnly={!isSearchable}
                    />
                ) : (
                    <div className={styles.display}>
                        {selectedOption?.label || placeholder}
                    </div>
                )}
                <div className={styles.icons}>
                    {isSearchable && inputValue && (
                        <button
                            type="button"
                            className={styles.clearButton}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleClear();
                            }}
                            aria-label="Очистить"
                        >
                            <Icon name="cross" className={styles.clearIcon} />
                        </button>
                    )}
                    <Icon
                        name={isOpen ? 'chevronUp' : 'chevronDown'}
                        className={styles.arrowIcon}
                    />
                </div>
            </div>

            {isOpen && (
                <div className={styles.menu}>
                    <div className={styles.options}>
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => (
                                <div
                                    key={option.value}
                                    className={`${styles.option} ${
                                        option.value === value ? styles.selected : ''
                                    }`}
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

export {Dropdown};
export default Dropdown;