import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../../shared/ui/logo';
import { NavMenu } from '../../shared/ui/nav-menu';
import { Search } from '../../shared/ui/search';
import { Button } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icons';
import styles from './Header.module.scss';

export interface HeaderProps {
  isAuth?: boolean;
  showSearch?: boolean;
  showMenu?: boolean;
  onSearchChange?: (value: string) => void;
  searchValue?: string;
  notificationsCount?: number;
  onLogout?: () => void;
  pushToLeft?: boolean;
  compactActions?: boolean;
  onCompactActionClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  isAuth = false,
  showSearch = true,
  showMenu = true,
  onSearchChange,
  pushToLeft = true,
  compactActions = false,
  searchValue = '',
  onCompactActionClick,
}) => {
  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${!pushToLeft ? styles.isWide : ''}`}>
        <div className={styles.logo}>
          <Logo />
        </div>

        {showMenu && (
          <div className={styles.nav}>
            <NavMenu />
          </div>
        )}

        {showSearch && (
          <div className={styles.search}>
            <Search
              value={searchValue}
              onChange={onSearchChange || (() => {})}
              placeholder='Искать навык'
            />
          </div>
        )}

        <div className={styles.actions}>
          {compactActions ? (
            <Button variant='tertiary' onClick={onCompactActionClick} hasIcon iconName='cross'>
              Закрыть
            </Button>
          ) : !isAuth ? (
            <>
              <div className={styles.iconGroup}>
                <Icon name='moon' className={styles.icon} />
              </div>
              <div className={styles.buttonGroup}>
                <Link to='/login'>
                  <Button variant='secondary'>Войти</Button>
                </Link>
                <Link to='/register'>
                  <Button variant='primary'>Зарегистрироваться</Button>
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className={styles.iconGroup}>
                <Icon name='moon' className={styles.icon} />
                <Icon name='notification' className={styles.icon} />
                <Icon name='like' className={styles.icon} />
              </div>
              <Link to='/profile' className={styles.profileLink}>
                <span className={styles.profileText}>Профиль</span>
                <img
                  src='/src/shared/assets/user-circle.png'
                  alt='Аватар'
                  className={styles.avatar}
                />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export { Header };
export default Header;
