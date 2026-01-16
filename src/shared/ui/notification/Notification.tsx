import React, { useState } from 'react';
import { Icon, type IconName } from '../icons';
import styles from './Notification.module.scss';

export interface NotificationProps {
    id?: string;
    icon?: IconName;
    text: string;
    onDismiss?: () => void;
    onGoTo?: () => void;
    className?: string;
}

const Notification: React.FC<NotificationProps> = ({
                                                       icon,
                                                       text,
                                                       onDismiss,
                                                       onGoTo,
                                                       className = '',
                                                   }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`${styles.notification} ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {icon && <Icon name={icon} className={styles.icon} />}
            <span className={styles.text}>{text}</span>
            {onGoTo && isHovered && (
                <button
                    type="button"
                    className={styles.gotoButton}
                    onClick={onGoTo}
                >
                    Перейти
                </button>
            )}
            {onDismiss && (
                <Icon
                    name='cross'
                    className={styles.closeButton}
                    onClick={onDismiss}
                    aria-label="Закрыть уведомление"
                />
            )}
        </div>
    );
};

export { Notification };
export default Notification;