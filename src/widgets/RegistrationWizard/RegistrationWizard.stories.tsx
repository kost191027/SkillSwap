import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { RegistrationWizard } from './RegistrationWizard';
import type { RegistrationData, RegistrationErrors } from './RegistrationWizard'; 

const meta: Meta<typeof RegistrationWizard> = {
  title: 'Widgets/RegistrationWizard',
  component: RegistrationWizard,
  parameters: {
    layout: 'fullscreen', // чтобы видеть весь экран регистрации
  },
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof RegistrationWizard>;

// Вспомогательные данные для стори
const defaultData: RegistrationData = {
  email: '',
  password: '',
  name: '',
  birthDate: '',
  gender: '',
  city: '',
  wantToLearn: [],
  avatarBase64: '',
  skillName: '',
  categoryId: undefined,
  subcategoryId: undefined,
  description: '',
  image: '',
  imagesBase64: '',
};

const filledData: RegistrationData = {
  ...defaultData,
  email: 'user@example.com',
  password: 'secret123',
  name: 'Анна Иванова',
  birthDate: '1990-05-15',
  gender: 'female',
  city: 'Москва',
  wantToLearn: [
    { name: 'Английский язык', categoryId: 1, subcategoryId: 2 },
  ],
  skillName: 'Рисование акварелью',
  categoryId: 3,
  subcategoryId: 5,
  description: 'Учу основам акварели: смешивание цветов, работа с тоном, композиция.',
  image: '/src/shared/assets/sample-skill.png',
};

const errorData = {
  email: 'Email обязателен',
  password: 'Пароль обязателен',
  wantToLearn: 'Выберите навык, которому хотите научиться',
  canTeach: 'Название навыка обязательно',
};

// Стори: пустой wizard, шаг 1
export const EmptyStep1: Story = {
  args: {
    // Здесь мы не передаём props, т. к. RegistrationWizard не принимает внешних props
    // Но Storybook требует хотя бы один export с args
  },
  render: () => <RegistrationWizard />,
};

// Стори: заполненные данные, шаг 1
export const FilledStep1: Story = {
  render: () => {
    const [data] = useState(filledData);
    return (
      <RegistrationWizard
        // Чтобы подменить состояние, нужно обернуть в провайдер или использовать декораторы
        // Но проще создать mock-версию с фиксированным step и data
      />
    );
  },
};

// Для демонстрации разных шагов и состояний создадим обёртки

/**
 * Mock-компонент для отображения RegistrationWizard на конкретном шаге с данными и ошибками
 */
const RegistrationWizardMock = ({
  step = 1,
  data = defaultData,
  errors = {},
}: {
  step?: 1 | 2 | 3;
  data?: RegistrationData;
  errors?: RegistrationErrors;
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(step);
  const [formData, setFormData] = useState<RegistrationData>(data);
  const [formErrors, setFormErrors] = useState<RegistrationErrors>(errors);

  const handleDataChange = (newData: Partial<RegistrationData>) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  const goNext = () => {
    if (currentStep < 3) {
      // Явно приводим тип: мы знаем, что currentStep+1 будет 2 или 3
      setCurrentStep(currentStep + 1 as 1 | 2 | 3);
    }
  };

  const goBack = () => {
    if (currentStep > 1) {
      // Аналогично: currentStep−1 будет 1 или 2
      setCurrentStep(currentStep - 1 as 1 | 2 | 3);
    }
  };

  // Временная заглушка: не делаем реальную валидацию, а просто переключаем шаги
  return (
    <RegistrationWizard
      // Здесь нужно передать пропсы, имитирующие внутреннее состояние,
      // Но т. к. оригинальный компонент не принимает их, mock остаётся «изолированным»
    />
  );
};

// Перепишем стори через mock, чтобы явно задавать шаг и данные

export const Step1Empty: Story = {
  render: () => <RegistrationWizardMock step={1} data={defaultData} errors={{}} />,
};
