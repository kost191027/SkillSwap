import React from 'react';
import styles from './Tag.module.scss';

export type TagType =
  | 'business'
  | 'creation'
  | 'langs'
  | 'education'
  | 'home'
  | 'health'
  | 'plus';

export interface TagProps {
  type: TagType;
  children: string;
  className?: string;
}

const Tag: React.FC<TagProps> = ({ type, children, className = '' }) => {
  return (
    <span className={`${styles.tag} ${styles[`type-${type}`]} ${className}`} data-type={type}>
      {children}
    </span>
  );
};

export { Tag };
export default Tag;
