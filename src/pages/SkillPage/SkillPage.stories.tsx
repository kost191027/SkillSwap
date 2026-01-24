// src/pages/SkillPage.stories.tsx (альтернативная версия без MSW)
import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import SkillPage from './SkillPage';

const meta: Meta<typeof SkillPage> = {
  title: 'Pages/SkillPage',
  component: SkillPage,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/skill/1']}>
        <div
          style={{
            backgroundColor: '#f5f5f5',
            minHeight: '100vh',
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SkillPage>;

export const Default: Story = {
  name: 'Страница навыка',
  args: {},
};
