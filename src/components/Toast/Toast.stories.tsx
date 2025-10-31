import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "../../index";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
  argTypes: {
    type: { control: "radio", options: ["success", "error"] },
    delay: { control: "number" },
    duration: { control: "number" },
    closable: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Toast>;

export const Success: Story = {
  args: {
    message: "Operation completed successfully!",
    type: "success",
    delay: 1000,
    duration: 3000,
    closable: false,
  },
};

export const SuccessClosable: Story = {
  args: {
    message: "Operation completed successfully!",
    type: "success",
    delay: 1000,
    duration: 3000,
    closable: true,
  },
};

export const Error: Story = {
  args: {
    message: "Something went wrong!",
    type: "error",
    delay: 1000,
    duration: 3000,
    closable: false,
  },
};

export const ErrorClosable: Story = {
  args: {
    message: "Something went wrong!",
    type: "error",
    delay: 1000,
    duration: 3000,
    closable: true,
  },
};