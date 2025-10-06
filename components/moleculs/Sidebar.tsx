import React, { useMemo, useEffect } from "react";
import * as LucideIcons from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { useAuthCheck } from "@/hooks/mutation/authtentication-mutation";
import { filterMenuByRole } from "@/libs/utils/menuFilter";
import { MenuItem } from "@/types/menu.types";
import { setActiveMenu, toggleSection } from "@/libs/features/MenuSlice";
import { resolveMenuPath } from "@/libs/utils/dynamic_menu";
import MenuSidebar from "../atoms/sidebar/menu-sidebar";
import SidebarHeader from "../atoms/sidebar/sidebar-header";
import SidebarFooter from "../atoms/sidebar/sidebar-footer";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onMenuClick?: (menuKey: string, path?: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onClose ,isOpen, onMenuClick }) => {
  const dispatch = useAppDispatch();
  const { menus, activeMenu, expandedSections } = useAppSelector((state) => state.menu);
  
  const { data: userData, isLoading } = useAuthCheck();
  const role = userData?.role_id;

  const filteredMenus = useMemo(() => {
    const filtered = filterMenuByRole(menus, Number(role));
    
    const resolveMenuItems = (items: MenuItem[]): MenuItem[] => {
      return items.map(item => {
        const resolvedPath = resolveMenuPath(item.path, Number(role), item.isDynamic);
        
        return {
          ...item,
          path: resolvedPath,
          children: item.children ? resolveMenuItems(item.children) : undefined
        };
      });
    };
    
    const resolved = resolveMenuItems(filtered);
    
    return resolved;
  }, [menus, role]);

  const handleMenuClick = (
    menuKey: string,
    path?: string,
    menuType?: MenuItem['type'],
    hasChildren?: boolean
  ) => {
    
    if (menuType === "section" && hasChildren) {
      dispatch(toggleSection(menuKey));
    } else if (menuType === "item" || menuType === null) {
      dispatch(setActiveMenu(menuKey));
      
      if (onMenuClick && path) {
        onMenuClick(menuKey, path);
      } else {
        console.warn("⚠️ [Sidebar Debug] onMenuClick not available or path is undefined:", {
          hasOnMenuClick: !!onMenuClick,
          path
        });
      }
    }
  };

  const getIconComponent = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (!IconComponent) {
      console.warn(`⚠️ [Sidebar Debug] Icon not found: ${iconName}, using fallback`);
    }
    return IconComponent || LucideIcons.Circle;
  };

  const renderMenuItem = (menu: MenuItem) => {
    const hasChildren = menu.children && menu.children.length > 0;
    const isExpanded = expandedSections[menu.key];
    const Icon = getIconComponent(menu.icon);

    if (menu.type === "section" && hasChildren) {
      return (
        <li key={menu.key} className="w-full min-h-0 overflow-hidden">
          <div
            onClick={() => {
              handleMenuClick(menu.key, menu.path, menu.type, hasChildren);
            }}
            className="flex items-center justify-between w-full p-3 rounded-md cursor-pointer text-gray-500 hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <Icon size={18} />
              <span className="text-sm font-eudo-bold">{menu.text}</span>
            </div>
            {isExpanded ? (
              <LucideIcons.ChevronDown size={16} />
            ) : (
              <LucideIcons.ChevronRight size={16} />
            )}
          </div>
          <div
            className={`
              transition-all duration-300 ease-in-out overflow-hidden
              ${isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
            `}
          >
            <ul className="ml-6 mt-2 space-y-2">
              {menu.children?.map((child) => {
                return (
                  <MenuSidebar
                    key={child.key}
                    menu={child}
                    activeMenu={activeMenu}
                    onClick={() => {
                      handleMenuClick(child.key, child.path, child.type, false);
                    }}
                  />
                );
              })}
            </ul>
          </div>
        </li>
      );
    }

    return (
      <MenuSidebar
        key={menu.key}
        menu={menu}
        activeMenu={activeMenu}
        onClick={() => {
          handleMenuClick(menu.key, menu.path, menu.type, false);
        }}
      />
    );
  };

  if (isLoading) {
    return (
      <aside className="bg-white shadow-2xs h-screen w-[270px] p-5">
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500">Loading menu...</p>
        </div>
      </aside>
    );
  }

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 xl:hidden"
          onClick={onClose}
        />
      )}
      
      <aside
        className={`
          bg-white shadow-2xs h-screen fixed xl:static top-0 left-0 z-50
          flex-shrink-0 overflow-hidden
          transition-all duration-300 ease-in-out
          ${isOpen 
            ? "w-[270px] translate-x-0" 
            : "w-0 xl:w-0 -translate-x-full xl:translate-x-0"
          }
        `}
      >
        <div className="flex flex-col justify-between h-full w-[270px] p-5">
          <SidebarHeader/>
          
          <div className="flex-1 overflow-y-auto mt-7 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {!role ? (
              <div className="text-center text-gray-500 mt-10">
                <p>Role tidak ditemukan</p>
                <p className="text-xs mt-2">Silakan login ulang</p>
              </div>
            ) : filteredMenus.length === 0 ? (
              <div className="text-center text-gray-500 mt-10">
                <p>Tidak ada menu tersedia</p>
                <p className="text-xs mt-2">Role ID: {role}</p>
              </div>
            ) : (
              <ul className="flex flex-col gap-3">
                {filteredMenus.map(renderMenuItem)}
              </ul>
            )}
          </div>
          
          <SidebarFooter/>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;