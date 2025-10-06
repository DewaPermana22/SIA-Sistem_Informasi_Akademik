import { useAuth } from '@/hooks/auth/useAuth';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { closeSidebar, openSidebar } from '@/libs/features/SidebarSlice';
import getRoleName from '@/libs/utils/get_role_name';
import { getTodayDate } from '@/libs/utils/get_today_date';
import { greetUser } from '@/libs/utils/greeting_user';
import { HomeIcon, PanelLeftCloseIcon, PanelRightCloseIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react'

const NavbarDashboard = () => {
    const dispatch = useAppDispatch();
    const { user } = useAuth();

    const handleExpandColapse = () => {
        if (isOpen) {
            dispatch(closeSidebar());
        } else {
            dispatch(openSidebar());
        }
    };
    const { isOpen } = useAppSelector((state) => state.sidebar);
    const router = useRouter();
    return (
        <nav className="flex border-b-gray-200 justify-between items-center border-b py-4 px-5 bg-white rounded-t-md">
            <div className="flex items-center gap-5">
                <button
                    onClick={handleExpandColapse}
                    title={isOpen ? "Collapse Sidebar" : "Expand Sidebar"}
                    className="border-r border-r-gray-400 pr-3"
                >
                    {isOpen ? (
                        <PanelLeftCloseIcon
                            size={25}
                            className="cursor-pointer text-gray-700 hover:text-purple-700 transition-colors"
                        />
                    ) : (
                        <PanelRightCloseIcon
                            size={25}
                            className="cursor-pointer text-gray-700 hover:text-purple-700 transition-colors"
                        />
                    )}
                </button>
                <h1 className="text-sm xl:text-base text-gray-700 font-medium">
                    {greetUser()}, {user?.name || 'User'}👋
                </h1>
            </div>

            <div className="flex items-center gap-3">
                <div className="xl:flex hidden items-center gap-3">
                    <span className="text-xs text-indigo-600 bg-indigo-100 px-2.5 py-1 rounded-lg font-medium">
                        {getRoleName(user?.role_id ?? 0)}
                    </span>
                    <span className="text-gray-400">/</span>
                    <span className="text-xs text-indigo-600 bg-indigo-100 px-2.5 py-1 rounded-lg font-medium">
                        {getTodayDate()}
                    </span>
                </div>

                <button
                    onClick={() => router.push("/")}
                    title="Kembali ke Beranda"
                    className="flex bg-[var(--blue)] font-medium p-1.5 rounded-lg hover:bg-indigo-700 cursor-pointer transition-colors duration-200 ease-linear items-center gap-1 text-xs text-white"
                >
                    <HomeIcon size={17} />
                    Beranda
                </button>
            </div>
        </nav>
    )
}

export default NavbarDashboard;