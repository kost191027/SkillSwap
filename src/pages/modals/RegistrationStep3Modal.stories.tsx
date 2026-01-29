import type { Meta, StoryObj } from '@storybook/react';
import { RegistrationStep3Modal } from './RegistrationStep3Modal';
import { useState } from 'react';

const meta: Meta<typeof RegistrationStep3Modal> = {
  title: 'Components/Modals/RegistrationStep3Modal',
  component: RegistrationStep3Modal,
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
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Открыто ли модальное окно',
    },
    skillTitle: {
      control: 'text',
      description: 'Название навыка',
    },
    skillCategory: {
      control: 'text',
      description: 'Категория навыка',
    },
    skillDescription: {
      control: 'text',
      description: 'Описание навыка',
    },
    onClose: {
      action: 'closed',
      description: 'Обработчик закрытия модалки',
    },
    onConfirm: {
      action: 'confirmed',
      description: 'Обработчик подтверждения',
    },
    onEdit: {
      action: 'edited',
      description: 'Обработчик редактирования',
    },
  },
};

export default meta;
type Story = StoryObj<typeof RegistrationStep3Modal>;

// Компонент-обертка с кнопкой открытия (как в ваших сторибуках)
const ModalWithButtonDemo = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      style={{
        padding: '40px',
        backgroundColor: '#f5f5f5',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
      }}
    >
      <button
        onClick={() => setIsOpen(true)}
        style={{
          padding: '12px 24px',
          backgroundColor: '#007AFF',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 500,
        }}
      >
        Открыть модалку регистрации (шаг 3)
      </button>

      <div
        style={{
          maxWidth: '800px',
          padding: '30px',
          backgroundColor: 'white',
          borderRadius: '12px',
          border: '1px solid #e0e0e0',
          boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
        }}
      >
        <h3 style={{ marginTop: 0 }}>Контент основной страницы</h3>
        <p>
          Это демонстрация основного контента страницы. Когда вы нажмете кнопку выше, модальное окно
          откроется поверх этого контента через React Portal.
        </p>
      </div>

      <RegistrationStep3Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={() => {
          console.log('Регистрация подтверждена');
          setIsOpen(false);
        }}
        onEdit={() => {
          console.log('Переход к редактированию');
          setIsOpen(false);
        }}
        skillTitle='Игра на барабанах'
        skillCategory='Творчество и искусство / Музыка и звук'
        skillDescription='Привет! Я играю на барабанах уже больше 10 лет — от репетиций в гараже до выступлений на сцене с живыми группами. Научу основам техники (и как не отбить себе пальцы), играть любимые ритмы и разбирать песни, импровизировать и звучать уверенно даже без партитуры'
      />
    </div>
  );
};

// Основная история с кнопкой
export const WithOpenButton: Story = {
  render: () => <ModalWithButtonDemo />,
  name: 'С кнопкой открытия',
};

// Открытая модалка
export const Default: Story = {
  args: {
    isOpen: true,
    skillTitle: 'Игра на барабанах',
    skillCategory: 'Творчество и искусство / Музыка и звук',
    skillDescription:
      'Привет! Я играю на барабанах уже больше 10 лет — от репетиций в гараже до выступлений на сцене с живыми группами. Научу основам техники (и как не отбить себе пальцы), играть любимые ритмы и разбирать песни, импровизировать и звучать уверенно даже без партитуры',
  },
  name: 'Открытая модалка',
};

// Пример с другим навыком
export const ProgrammingSkill: Story = {
  args: {
    isOpen: true,
    skillTitle: 'Веб-разработка на React',
    skillCategory: 'Технологии / Программирование',
    skillDescription:
      'Full-stack разработчик с 8-летним опытом. Научу создавать современные веб-приложения на React, работать с API, использовать TypeScript и лучшие практики разработки.',
  },
  name: 'Навык программирования',
};

// Закрытая модалка
export const Closed: Story = {
  args: {
    isOpen: false,
    skillTitle: 'Игра на барабанах',
    skillCategory: 'Творчество и искусство / Музыка и звук',
    skillDescription: 'Привет! Я играю на барабанах уже больше 10 лет...',
  },
  name: 'Закрытая модалка',
};
