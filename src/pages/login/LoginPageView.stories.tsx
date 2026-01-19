import type { Meta, StoryObj } from '@storybook/react-vite';
import { LoginPageView } from './LoginPageView';

type Story = StoryObj<typeof LoginPageView>;

const meta: Meta<typeof LoginPageView> = {
  title: 'Pages/LoginPageView',
  component: LoginPageView,
  tags: ['autodocs'],
  argTypes: {
    formData: { control: 'object' },
    errors: { control: 'object' },
    onLogoClick: { action: 'logoClick' },
    onClose: { action: 'close' },
    onChange: { action: 'onChange' },
    onSubmit: { action: 'onSubmit' },
    onRegisterClick: { action: 'onRegisterClick' },
  },
};

export default meta;

export const EmptyForm: Story = {
  args: {
    formData: {},
    errors: {},
    onChange: () => {},
    onSubmit: () => {},
  },
};

export const ErrorWrongLogPass: Story = {
  args: {
    formData: { email: 'test@gmail.ru', password: '123' },
    errors: {
      common: 'Email или пароль неверны. Проверьте данные и попробуйте снова',
    },
    onChange: () => {},
    onSubmit: () => {},
  },
};
