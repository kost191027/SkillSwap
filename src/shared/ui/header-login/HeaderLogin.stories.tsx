import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeaderLogin } from './HeaderLogin';

const meta: Meta<typeof HeaderLogin> = {
  title: 'components/HeaderLogin',
  component: HeaderLogin,
};

export default meta;

type Story = StoryObj<typeof HeaderLogin>;

export const Default: Story = {};
