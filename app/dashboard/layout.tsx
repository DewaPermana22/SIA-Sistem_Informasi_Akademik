'use client';
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import Sidebar from "@/components/moleculs/Sidebar";
import { ProtectedRoute } from "@/components/Guard/ProtectedRoute";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { setActiveMenu, expandSection } from "@/libs/features/MenuSlice";
import LogoutModal from "@/components/moleculs/modals/application-modal/logout-modal";
import { closeModals } from "@/libs/features/ModalSlice";
import { useLogoutMutation } from "@/hooks/mutation/authtentication-mutation";
import NavbarDashboard from "@/components/moleculs/navbar-dashboard";
import { closeSidebar } from "@/libs/features/SidebarSlice";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { activeMenu, menus } = useAppSelector((state) => state.menu);
  const { isOpen } = useAppSelector((state) => state.sidebar);
  const modal = useAppSelector((state) => state.modals);
  const logoutMutation = useLogoutMutation();


  const handelLogout = () => {
    try {
      logoutMutation.mutate();
      dispatch(closeModals("logout_confirmation"))
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  useEffect(() => {
    const findMenuByPath = (items: any[], path: string): any => {
      for (const item of items) {
        if (item.path === path) {
          return item;
        }
        if (item.children) {
          const found = findMenuByPath(item.children, path);
          if (found) {
            dispatch(expandSection(item.key));
            return found;
          }
        }
      }
      return null;
    };

    const activeMenuItem = findMenuByPath(menus, pathname);
    if (activeMenuItem) {
      dispatch(setActiveMenu(activeMenuItem.key));
    }
  }, [pathname, menus, dispatch]);

  const handleMenuClick = (menuKey: string, path?: string) => {
    if (!menuKey || !path) return;

    dispatch(setActiveMenu(menuKey));

    router.push(path);
  };

  return (
    <ProtectedRoute allowedRoles={[1, 2, 3, 4]}>
      <div className="flex h-screen overflow-hidden">
        <Sidebar
          onMenuClick={handleMenuClick}
          isOpen={isOpen}
          onClose={() => dispatch(closeSidebar())}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <NavbarDashboard />

          <main className="flex-1 overflow-y-auto  bg-gray-50 p-6">
            {children}
          </main>
        </div>
      </div>

      <LogoutModal isOpen={modal.logout_confirmation} onClose={() => dispatch(closeModals("logout_confirmation"))} onSubmit={
        handelLogout
      } />
    </ProtectedRoute>
  );
}