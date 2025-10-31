import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "../../index";

const meta: Meta<typeof Input> = {
  title: "Input/Types",
  component: Input,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Text: Story = {
  args: {
    type: "text",
    placeholder: "Write your text",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Write your password",
  },
};

export const Clearable: Story = {
  args: {
    type: "password",
    placeholder: "Clearable input",
    clearable: true,
  },
};