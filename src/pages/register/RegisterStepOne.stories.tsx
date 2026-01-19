import type { Meta, StoryObj } from '@storybook/react-vite';
import { RegisterStepOne } from './RegisterStepOne';


// Тип пропсов для стори
type Story = StoryObj<typeof RegisterStepOne>;


const meta: Meta<typeof RegisterStepOne> = {
  title: 'Pages/RegisterStepOne',
  component: RegisterStepOne,
  tags: ['autodocs'],
  argTypes: {
    formData: {
      control: 'object',
      description: 'Данные формы регистрации (email, password)',
    },
    errors: {
      control: 'object',
      description: 'Ошибки валидации полей',
    },
    onLogoClick: {
      action: 'logoClick',
      description: 'Обработчик клика по логотипу',
    },
    onClose: {
      action: 'close',
      description: 'Обработчик закрытия страницы',
    },
    onChange: {
      action: 'formChange',
      description: 'Обработчик изменения данных формы',
    },
    onNext: {
      action: 'nextStep',
      description: 'Обработчик перехода к следующему шагу',
    },
  },
};

export default meta;

// Базовая история (без ошибок)
export const Base: Story = {
  args: {
    formData: {
      email: '',
      password: '',
    },
    errors: {},
    onLogoClick: () => console.log('Logo clicked'),
    onClose: () => console.log('Close clicked'),
    onChange: (data) => console.log('Form changed:', data),
    onNext: () => console.log('Next step'),
  },
};

// История с заполненными данными формы
export const FilledForm: Story = {
  args: {
    ...Base.args,
    formData: {
      email: 'user@example.com',
      password: 'securepassword123',
    },
  },
};

// История с ошибками валидации
export const WithErrors: Story = {
  args: {
    ...Base.args,
    formData: {
      email: 'invalid-email',
      password: 'short',
    },
    errors: {
      email: 'Введите корректный email',
      password: 'Пароль должен быть не менее 8 символов',
      confirmPassword: 'Пароли не совпадают',
    },
  },
};

// История без обработчиков (минимальная конфигурация)
export const Minimal: Story = {
  args: {
    formData: {},
    errors: {},
    onChange: () => {},
    onNext: () => {},
  },
};
