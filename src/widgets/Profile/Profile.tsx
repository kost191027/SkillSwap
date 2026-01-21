import React, { useState } from 'react';
import { Icon, type IconName } from '../../shared/ui/icons';
import styles from './Profile.module.scss';
import clsx from 'clsx';

interface MenuItem {
    id: string;
    label: string;
    icon: IconName;
}

const menuItems: MenuItem[] = [
    { id: 'requests', label: 'Заявки', icon: 'request' },
    { id: 'exchanges', label: 'Мои обмены', icon: 'messageText' },
    { id: 'favorites', label: 'Избранное', icon: 'like' },
    { id: 'skills', label: 'Мои навыки', icon: 'idea' },
    { id: 'personal', label: 'Личные данные', icon: 'user' },
];

const Profile: React.FC = () => {
    const [activeTab, setActiveTab] = useState('personal');

    return (
        <div className={styles.profileLayout}>
            <aside className={styles.sidebar}>
                <nav className={styles.nav}>
                    <ul className={styles.navList}>
                        {menuItems.map((item) => (
                            <li key={item.id} className={styles.navItem}>
                                <button
                                    type="button"
                                    className={clsx(styles.navButton, {
                                        [styles.active]: activeTab === item.id,
                                    })}
                                    onClick={() => setActiveTab(item.id)}
                                >
                                    <Icon name={item.icon} className={styles.icon} />
                                    <span className={styles.label}>{item.label}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
            <main className={styles.content}>
                <div className={styles.placeholder}>
                    <h2>{menuItems.find((item) => item.id === activeTab)?.label}</h2>
                    <p>Контент для данного раздела в данный момент находится в разработке.</p>
                </div>
            </main>
        </div>
    );
};

export default Profile;
