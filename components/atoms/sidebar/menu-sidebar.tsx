import React from 'react';
import * as LucideIcons from 'lucide-react';
import { MenuItem } from '../../../types/menu.types';
import Link from 'next/link';

interface MenuSidebarProps {
  menu: MenuItem;
  activeMenu: string;
  onClick: (key: string) => void;
}

const MenuSidebar: React.FC<MenuSidebarProps> = ({ menu, activeMenu, onClick }) => {
  const Icon = LucideIcons[menu.icon as keyof typeof LucideIcons] as React.ComponentType<{ size: number }>;

  return (
    <Link
      href={menu.path || '#'}
      className={`flex items-center gap-3 ${activeMenu === menu.key
          ? "bg-[var(--blue)] text-white"
          : "text-gray-700 hover:bg-gray-100"
        } p-2 rounded-lg text-sm font-eudo-bold cursor-pointer transition-colors duration-200`}
      onClick={(e) => {
        if (!menu.path) {
          e.preventDefault();
        }
        onClick(menu.key);
      }}
    >
      {Icon && <Icon size={18} />}
      {menu.text}
    </Link>
  );
};

export default MenuSidebar;