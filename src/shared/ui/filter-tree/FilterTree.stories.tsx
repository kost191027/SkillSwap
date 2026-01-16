import type { Meta, StoryObj } from '@storybook/react';
import { FilterTree } from '.';

const meta: Meta<typeof FilterTree> = {
  title: 'Components/FilterTree',
  component: FilterTree,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ padding: '20px', maxWidth: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof FilterTree>;

export const Example: Story = {
  args: {
    categoryUrl: '/db/category.json',
    skillsUrl: '/db/skills.json',
    maxVisibleRoot: 2,
    onSelectionChange: (selected) => console.log('Selected:', selected),
  },
};
