import React from 'react';
import styles from './TextArea.module.scss';

export interface TextAreaProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
  className?: string;
}

const TextArea: React.FC<TextAreaProps> = ({
  label,
  value,
  onChange,
  placeholder,
  disabled = false,
  rows = 3,
  className = '',
}) => {
  return (
    <div className={`${styles.textArea} ${className}`}>
      {label && <label className={styles.label}>{label}</label>}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        className={styles.input}
      />
    </div>
  );
};

export { TextArea };
export default TextArea;
