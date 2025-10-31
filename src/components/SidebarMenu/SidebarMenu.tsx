import { useState } from "react";
import type { SidebarMenuProps } from "./SidebarMenu.types";
import styles from "./SidebarMenu.module.css";

const SidebarMenu = ({ isOpen, onClose, items }: SidebarMenuProps) => {
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});

  const toggleSubmenu = (label: string) => {
    setOpenSubmenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <>
      {isOpen && <div className={styles.backdrop} onClick={onClose}></div>}

      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <button className={styles.closeButton} onClick={onClose}>
          x
        </button>

        <nav>
          <ul className={styles.menuList}>
            {items.map((item) => (
              <li key={item.label}>
                <div
                  className={styles.menuItem}
                  onClick={() =>
                    item.children ? toggleSubmenu(item.label) : undefined
                  }
                >
                  {item.label}
                  {item.children && (
                    <span className={styles.arrow}>
                      {openSubmenus[item.label] ? "▾" : "▸"}
                    </span>
                  )}
                </div>

                <ul
                  className={`${styles.submenu} ${
                    openSubmenus[item.label] ? styles.submenuOpen : ""
                  }`}
                >
                  {item.children?.map((child) => (
                    <li key={child.label} className={styles.submenuItem}>
                      {child.label}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default SidebarMenu;