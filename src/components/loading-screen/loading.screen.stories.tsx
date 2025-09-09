import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LoadingScreen } from "./loading-screen";

const meta = {
  title: "Components/LoadingScreen",
  component: LoadingScreen,
} satisfies Meta<typeof LoadingScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  decorators: [
    (Story) => (
      <div style={{ height: "80vh", position: "relative", background: "red" }}>
        <Story />
      </div>
    ),
  ],
};
