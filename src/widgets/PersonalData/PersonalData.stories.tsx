import type { Meta, StoryObj } from '@storybook/react';
import PersonalData, { type PersonalDataProps } from './PersonalData';
import fotoImg from './foto.jpg';

const noop = () => {};

// Экспорт метаданных Storybook
const meta: Meta<typeof PersonalData> = {
  title: 'Widgets/PersonalData',
  component: PersonalData,
  parameters: { layout: 'centered' },
};

export default meta;

// Используем StoryObj
type Story = StoryObj<PersonalDataProps>;

export const Default: Story = {
  args: {
    emailValue: 'maria@gmail.com',
    emailOnChange: noop,
    nameValue: 'Мария',
    nameOnChange: noop,
    dateValue: new Date(1995, 9, 28),
    dateOnChange: noop,
    genderValue: 'female',
    genderOnChange: noop,
    cityValue: 'msk',
    cityOnChange: noop,
    aboutValue: 'Ну что мне о себе рассказать',
    aboutOnChange: noop,
    foto: fotoImg,
  },
};
