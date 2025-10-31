export type MenuItem = {
  label: string;
  link?: string;
  children?: MenuItem[];
};

export type SidebarMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
};