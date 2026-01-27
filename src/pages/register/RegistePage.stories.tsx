import type { Meta, StoryObj } from '@storybook/react';
import { BrowserRouter as Router } from 'react-router-dom'; // Импорт роутера
import RegisterPage from './RegisterPage';
import type { RegisterPageProps } from './RegisterPage';
import type { RegistrationData } from '../../widgets/RegistrationWizard/RegistrationWizard';


const meta: Meta<RegisterPageProps> = {
  title: 'Pages/RegisterPage',
  component: RegisterPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'gray', value: '#f5f5f5' },
      ],
    },
  },
  // Обёртка для всех историй
  decorators: [
    (Story) => (
      <Router>
        <Story />
      </Router>
    ),
  ],
};

export default meta;

type Story = StoryObj<RegisterPageProps>;

export const Default: Story = {};

export const WithSubmitHandler: Story = {
  args: {
    onSubmit: (data: RegistrationData) => {
      console.log('Данные регистрации (из Storybook):', data);
      alert(
        `Регистрация завершена!\n` +
        `Email: ${data.email || 'не указан'}\n` +
        `Имя: ${data.name || 'не указано'}`
      );
    },
  },
};

