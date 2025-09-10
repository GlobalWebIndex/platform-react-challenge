import type { Preview } from "@storybook/nextjs-vite";
import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes";

const preview: Preview = {
  parameters: {
    parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <Theme>
        <Story />
      </Theme>
    ),
  ],
};

export default preview;