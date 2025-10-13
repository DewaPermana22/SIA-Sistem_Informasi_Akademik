import { MenuItem } from "@/types/menu.types";

export const filterMenuByRole = (
  menus: MenuItem[],
  role: number | null | undefined
): MenuItem[] => {
  if (!role) {
    return [];
  }

  const roleNum = Number(role);

  const filteredMenus = menus.filter((menu) => {
    const menuRoles = menu.roles.map((r) => Number(r));
    return menuRoles.includes(roleNum);
  });

  const menusWithFilteredChildren = filteredMenus.map((menu) => {
    if (menu.children && menu.children.length > 0) {
      const filteredChildren = menu.children.filter((child) => {
        const childRoles = child.roles.map((r) => Number(r));
        return childRoles.includes(roleNum);
      });
      return {
        ...menu,
        children: filteredChildren,
      };
    }
    return menu;
  });

  const finalMenus = menusWithFilteredChildren.filter((menu) => {
    if (
      menu.type === "section" &&
      (!menu.children || menu.children.length === 0)
    ) {
      return false;
    }
    return true;
  });

  return finalMenus;
};
