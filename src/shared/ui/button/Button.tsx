import React from 'react';
import styles from './Button.module.scss';

export type ButtonVariant =
    | 'primary'
    | 'secondary'
    | 'tertiary';

export type ButtonSize = 'content' | 'full';

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant: ButtonVariant;
    size?: ButtonSize;
    children?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
                                           variant,
                                           size = 'content',
                                           children,
                                           className,
                                           ...props
                                       }) => {
    const buttonClass = [
        styles.button,
        styles[variant],
        size === 'full' && styles.fullWidth,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button
            className={buttonClass}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;