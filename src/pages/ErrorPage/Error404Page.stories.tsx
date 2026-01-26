import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { Error404PageUI } from './Error404PageUI';
import { useState } from 'react';

const meta: Meta<typeof Error404PageUI> = {
  title: 'Pages/Error404PageUI',
  component: Error404PageUI,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  argTypes: {
    errorType: {
      control: 'radio',
      options: [404, 500],
      description: 'Тип ошибки',
    },
    showHeader: {
      control: 'boolean',
      description: 'Показывать шапку',
      defaultValue: true,
    },
    showFooter: {
      control: 'boolean',
      description: 'Показывать подвал',
      defaultValue: true,
    },
    onRetry: {
      action: 'retry',
      description: 'Обработчик кнопки "Сообщить об ошибке"',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Error404PageUI>;

// История с управлением поиском
const Error404PageUIWithSearch = (args: any) => {
  const [searchValue, setSearchValue] = useState('');
  return (
    <Error404PageUI
      {...args}
      searchValue={searchValue}
      onSearchChange={setSearchValue}
    />
  );
};

// 404 ошибка
export const Page404: Story = {
  render: (args) => <Error404PageUIWithSearch {...args} />,
  args: {
    errorType: 404,
    showHeader: true,
    showFooter: true,
  },
  name: '404 Page Not Found',
};

// 500 ошибка
export const Page500: Story = {
  render: (args) => <Error404PageUIWithSearch {...args} />,
  args: {
    errorType: 500,
    showHeader: true,
    showFooter: true,
  },
  name: '500 Server Error',
};

// Без шапки и подвала
export const Minimal: Story = {
  args: {
    errorType: 404,
    showHeader: false,
    showFooter: false,
  },
  name: 'Minimal Error Page',
};