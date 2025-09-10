import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { fn } from "storybook/test";

import { Button } from "./button";

const meta = {
  title: "Components/Button",
  component: Button,

  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Soft: Story = {
  args: {
    children: "Button",
    variant: "soft",
  },
};

export const Outline: Story = {
  args: {
    children: "Button",
    variant: "outline",
  },
};

export const Large: Story = {
  args: {
    size: "4",
    children: "Button",
  },
};

export const Small: Story = {
  args: {
    size: "1",
    children: "Button",
  },
};
