import type { Meta, StoryObj } from "@storybook/react";
import SidebarMenu from "./SidebarMenu";
import type { MenuItem } from "./SidebarMenu.types";
import { useState } from "react";
import css from "./SidebarMenu.module.css";

const meta: Meta<typeof SidebarMenu> = {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof SidebarMenu>;

const Template = (args: any) => {
  const [open, setOpen] = useState(args.isOpen);
  return (
    <>
      <button className={css.openBtn} onClick={() => setOpen(true)}>Open Sidebar</button>
      <SidebarMenu {...args} isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};

const oneLevelItems: MenuItem[] = [
  { label: "Home" },
  { label: "About" },
  { label: "Contact" },
];

const twoLevelItems: MenuItem[] = [
  {
    label: "Products",
    children: [
      { label: "Phones" },
      { label: "Laptops" },
      { label: "Accessories" },
    ],
  },
  {
    label: "Services",
    children: [
      { label: "Repairs" },
      { label: "Consulting" },
    ],
  },
];

export const OneLevel: Story = {
  render: Template,
  args: {
    isOpen: false,
    items: oneLevelItems,
  },
};

export const TwoLevel: Story = {
  render: Template,
  args: {
    isOpen: false,
    items: twoLevelItems,
  },
};

export const Open: Story = {
  render: Template,
  args: {
    isOpen: true,
    items: twoLevelItems,
  },
};