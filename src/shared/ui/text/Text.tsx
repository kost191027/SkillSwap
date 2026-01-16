import React from 'react';
import styles from './Text.module.scss';

export type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption';

interface TextProps {
  variant: TextVariant;
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

const Text: React.FC<TextProps> = ({ variant, children, className = '', as }) => {
  const Component = as || getTag(variant);

  return <Component className={`${styles[variant]} ${className}`.trim()}>{children}</Component>;
};

function getTag(variant: TextVariant): React.ElementType {
  switch (variant) {
    case 'h1':
      return 'h1';
    case 'h2':
      return 'h2';
    case 'h3':
      return 'h3';
    case 'h4':
      return 'h4';
    case 'body':
      return 'p';
    case 'caption':
      return 'span';
    default:
      return 'span';
  }
}

export { Text };
export default Text;
