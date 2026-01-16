import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';
import type { ButtonVariant, ButtonSize } from './Button';

const meta: Meta<typeof Button> = {
    title: 'Components/Button',
    component: Button,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'tertiary'] as ButtonVariant[],
            description: 'Стиль кнопки',
        },
        size: {
            control: 'radio',
            options: ['content', 'full'] satisfies ButtonSize[],
            description: 'Размер: под содержимое или на всю ширину',
        },
        disabled: {
            control: 'boolean',
            description: 'Отключить кнопку',
        },
    },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Example: Story = {
    args: {
        variant: 'primary',
        children: 'Я кнопка',
    },
};