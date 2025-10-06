import { openModals } from "@/libs/features/ModalSlice";
import { Avatar } from "@heroui/avatar";
import { CircleUserRoundIcon, DoorOpenIcon } from "lucide-react";
import Link from "next/link";
import React from "react";
import { useDispatch } from "react-redux";

const SidebarFooter = () => {
  const dispatch = useDispatch();
  return (
    <>
      <div className="flex-shrink-0 mt-auto">
        <ul className="flex flex-col">
          <Link
            href="profile"
            className="text-gray-700 flex items-center gap-3 cursor-pointer hover:bg-indigo-100 p-3 rounded-md transition-colors duration-200"
          >
            <Avatar size="sm">
              <CircleUserRoundIcon size={20} />
            </Avatar>
            Profile
          </Link>
          <li
            onClick={() => dispatch(openModals("logout_confirmation"))}
            className="text-red-500 flex gap-3 cursor-pointer hover:bg-red-500/10 p-3 rounded-md transition-colors duration-200"
          >
            <DoorOpenIcon size={20} />
            Logout
          </li>
        </ul>
      </div>
    </>
  );
};

export default SidebarFooter;
