import React from 'react';
import styles from './Logo.module.scss';
import starIcon from '../../assets/Star 6.png';

const Logo: React.FC = () => {
  return (
    <div className={styles.logo}>
      <div className={styles.logopic}>
        <img
          src={starIcon}
          alt='Логотип'
          className={styles.logoicon}
          loading='lazy'
          decoding='async'
        />
      </div>
      <p className={styles.logotext}>SkillSwap</p>
    </div>
  );
};

export default Logo;
