import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { ProfilePageUI } from './ProfilePageUI';

const noop = () => {};

const meta: Meta<typeof ProfilePageUI> = {
  title: 'Pages/ProfilePageUI',
  component: ProfilePageUI,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof ProfilePageUI>;

export const Default: Story = {
  args: {
    headerOnSearchChange: noop,
    headerOnCompactActionClick: noop,
    headerOnLogout: noop,
  },
};
