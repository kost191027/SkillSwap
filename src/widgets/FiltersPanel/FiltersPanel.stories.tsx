import type { Meta, StoryObj } from '@storybook/react';
import FiltersPanel from './FiltersPanel';

const meta: Meta<typeof FiltersPanel> = {
  title: 'Widgets/FiltersPanel',
  component: FiltersPanel,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof FiltersPanel>;

export const Default: Story = {
  render: () => <FiltersPanel />,
};
