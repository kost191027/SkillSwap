import React from 'react';
import { Logo } from '../logo';
import { Icon } from '../icons';
import styles from './HeaderLogin.module.css';

/**
 * Интерфейс пропсов для компонента HeaderLogin
 * @property {() => void} [onLogoClick] - Обработчик клика по логотипу (опционально)
 * @property {() => void} [onClose] - Обработчик закрытия компонента (опционально)
 * @property {string} [className] - Дополнительные CSS-классы для кастомизации (опционально)
 */
export interface HeaderLoginProps {
    onLogoClick?: () => void;
    onClose?: () => void;
    className?: string;
}

/**
 * Компонент шапки для страницы авторизации
 * Содержит логотип слева и кнопку закрытия справа
 * 
 * @param {HeaderLoginProps} props - Пропсы компонента
 * @returns {JSX.Element} Разметка шапки авторизации
 */
export const HeaderLogin: React.FC<HeaderLoginProps> = ({ 
    onLogoClick,
    onClose,
    className
}) => {
    return (
        <header className={`${styles.header} ${className || ''}`}>
            {/* Левая часть шапки - содержит логотип */}
            <div className={styles.left}>
                <Logo
                    // onClick={onLogoClick} 
                    // TODO: Добавить обработчик клика в компонент Logo
                    // Текущий статус: закомментирован, так как компонент Logo
                    // пока не поддерживает пропс onClick
                />
            </div>

            {/* Правая часть шапки - содержит кнопку закрытия */}
            <div className={styles.right}>
                <div
                    className={styles.closeBtn}
                    onClick={onClose} // Обработчик нажатия на кнопку закрытия
                    role="button" // Указываем, что элемент является кнопкой для доступности
                    tabIndex={0} // Делаем элемент фокусируемым с клавиатуры
                    aria-label="Закрыть" // Описание для скринридеров
                >
                    {/* Текст кнопки закрытия */}
                    <span className={styles.closeText}>Закрыть</span>
                    {/* Иконка крестика */}
                    <Icon name="cross" />
                </div>
            </div>
        </header>
    );
};
