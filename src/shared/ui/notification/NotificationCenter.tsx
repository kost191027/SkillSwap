import React, { useState, useEffect } from 'react';
import { Notification, type NotificationProps } from './Notification';
import styles from './NotificationCenter.module.scss';

export interface NotificationCenterProps {
    notifications: Omit<NotificationProps, 'onDismiss'>[];
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ notifications }) => {
    // Для анимации: будем отображать только те, что ещё не удалены
    const [visibleNotifications, setVisibleNotifications] = useState(notifications);

    // Обновляем список при изменении входящих уведомлений
    useEffect(() => {
        setVisibleNotifications(notifications);
    }, [notifications]);

    const handleDismiss = (idToRemove: string) => {
        setVisibleNotifications(prev => prev.filter(n => n.id !== idToRemove));
    };

    return (
        <div className={styles.center}>
            {visibleNotifications.map((notif) => (
                <Notification
                    key={notif.id}
                    {...notif}
                    onDismiss={() => handleDismiss(notif.id!)}
                    className={styles.fadeIn}
                />
            ))}
        </div>
    );
};

export default NotificationCenter;