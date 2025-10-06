import { MenuItem } from "@/types/menu.types";

export const filterMenuByRole = (
  menus: MenuItem[],
  role: number | null | undefined
): MenuItem[] => {
  console.log("=== FILTER MENU DEBUG ===");
  console.log("Input role:", role, "Type:", typeof role);
  console.log("Total menus:", menus.length);

  if (!role) {
    console.log("Role is falsy, returning empty");
    return [];
  }

  const roleNum = Number(role);
  console.log("Converted role:", roleNum);

  const step1 = menus.filter((menu) => {
    console.log(`\nChecking menu: "${menu.text}"`);
    console.log("  Original roles:", menu.roles);
    console.log("  Original roles types:", menu.roles.map(r => typeof r));
    
    const menuRoles = menu.roles.map(r => Number(r));
    console.log("  Converted roles:", menuRoles);
    console.log("  Looking for roleNum:", roleNum, "Type:", typeof roleNum);
    
    const hasAccess = menuRoles.includes(roleNum);
    console.log("  includes() result:", hasAccess);
    
    console.log("  Manual check:");
    menuRoles.forEach(r => {
      console.log(`    ${r} === ${roleNum}?`, r === roleNum);
    });
    
    return hasAccess;
  });

  console.log("After first filter:", step1.length, "menus");

  const step2 = step1.map((menu) => {
    if (menu.children && menu.children.length > 0) {
      const filteredChildren = menu.children.filter((child) => {
        const childRoles = child.roles.map(r => Number(r));
        const childHasAccess = childRoles.includes(roleNum);
        console.log(`  Child "${child.text}":`, {
          originalRoles: child.roles,
          convertedRoles: childRoles,
          hasAccess: childHasAccess
        });
        return childHasAccess;
      });
      console.log(`Menu "${menu.text}" children: ${menu.children.length} -> ${filteredChildren.length}`);
      return {
        ...menu,
        children: filteredChildren,
      };
    }
    return menu;
  });

  const step3 = step2.filter((menu) => {
    if (
      menu.type === "section" &&
      (!menu.children || menu.children.length === 0)
    ) {
      console.log(`Removing empty section: "${menu.text}"`);
      return false;
    }
    return true;
  });

  console.log("Final result:", step3.length, "menus");
  console.log("Final menus:", step3.map(m => m.text));
  
  return step3;
};