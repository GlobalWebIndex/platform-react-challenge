import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { fn } from 'storybook/test';

import { Button } from './button';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Components/Button',
  component: Button,

  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    children: 'Button',
    variant: 'soft',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Button',
    variant: 'outline',
  },
};

export const Large: Story = {
  args: {
    size: "4",
    children: 'Button',
  },
};

export const Small: Story = {
  args: {
    size: '1',
    children: 'Button',
  },
};
