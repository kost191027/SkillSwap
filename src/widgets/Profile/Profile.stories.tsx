import type { Meta, StoryObj } from '@storybook/react';
import Profile from './Profile';

const meta: Meta<typeof Profile> = {
    title: 'Widgets/Profile',
    component: Profile,
    parameters: {
        layout: 'fullscreen',
        viewport: {
            defaultViewport: 'desktop',
        },
    },
    decorators: [
        (Story) => (
            <div style={{ backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
                <Story />
            </div>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof Profile>;

export const Default: Story = {};
