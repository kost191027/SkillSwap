import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { Error404Page } from './Error404Page';
import { useState } from 'react';

const meta: Meta<typeof Error404Page> = {
  title: 'Pages/Error404Page',
  component: Error404Page,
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

type Story = StoryObj<typeof Error404Page>;

// История с управлением поиском
const Error404PageWithSearch = (args: any) => {
  const [searchValue, setSearchValue] = useState('');
  return (
    <Error404Page
      {...args}
      searchValue={searchValue}
      onSearchChange={setSearchValue}
    />
  );
};

// 404 ошибка
export const Page404: Story = {
  render: (args) => <Error404PageWithSearch {...args} />,
  args: {
    errorType: 404,
    showHeader: true,
    showFooter: true,
  },
  name: '404 Page Not Found',
};

// 500 ошибка
export const Page500: Story = {
  render: (args) => <Error404PageWithSearch {...args} />,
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