import type { Meta, StoryObj } from '@storybook/react';
import { Dropdown, type DropdownOption } from './Dropdown';
import { useState } from 'react';

const cities: DropdownOption[] = [
    { value: 'spb', label: 'Санкт-Петербург' },
    { value: 'samara', label: 'Самара' },
    { value: 'sar', label: 'Саратов' },
    { value: 'msk', label: 'Москва' },
    { value: 'ekb', label: 'Екатеринбург' },
    { value: 'novosib', label: 'Новосибирск' },
    { value: 'kazan', label: 'Казань' },
    { value: 'nsk', label: 'Нижний Новгород' },
];

const meta: Meta<typeof Dropdown> = {
    title: 'Components/Dropdown',
    component: Dropdown,
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div style={{ padding: '20px', maxWidth: '400px' }}>
                <Story />
            </div>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof Dropdown>;

export const Example: Story = {
    render: () => {
        const [value, setValue] = useState<string>('');
        return (
            <Dropdown
                label="Город"
                options={cities}
                value={value}
                onChange={setValue}
                placeholder="Не указан"
            />
        );
    },
};

export const Searchable: Story = {
    render: () => {
        const [value, setValue] = useState<string>('');
        return (
            <Dropdown
                label="Выберите город"
                options={cities}
                value={value}
                onChange={setValue}
                isSearchable={true}
                placeholder="Начните ввод..."
            />
        );
    },
};