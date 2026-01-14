import type { StoryObj } from '@storybook/react';
import type { Meta } from '@storybook/react';
import Button from "../components/Button.tsx";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Red: Story = {
  args: {
    label: "Press me",
    backgroundColor: "red",
  }
};

export const Green: Story = {
  args: {
    label: "Click me",
    backgroundColor: "green"
  }
};

export const Blue: Story = {
  args: {
    label: "Subscribe",
    backgroundColor: "blue"
  }
};

