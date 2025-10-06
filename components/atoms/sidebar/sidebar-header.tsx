import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { closeSidebar } from "@/libs/features/SidebarSlice";
import { X } from "lucide-react";
import React from "react";

interface SidebarHeaderType {
  classnames?: string;
}

const SidebarHeader = ({ classnames = "" } : SidebarHeaderType) => {
  const dispatch = useAppDispatch();
  const {isOpen} = useAppSelector(state => state.sidebar);

  const handleClose = () => {
    if (isOpen) {
      dispatch(closeSidebar());
    }
  }

  return (
    <div className={`flex items-center flex-shrink-0 ${classnames}`}>
      <object
        className="max-w-[50px] w-full h-auto object-contain"
        data="/logo.svg"
        type=""
      />
      <div className="flex flex-col justify-start">
        <p className="font-bold text-[var(--blue)] text-sm">
          SIA RPLSMKDJ.
        </p>
        <span className="text-xs text-neutral-700">
          SISTEM INFORMASI AKADEMIK
        </span>
      </div>
      <X
        onClick={handleClose}
        size={20}
        className="absolute xl:hidden block top-5 right-5 text-[var(--blue)] cursor-pointer"
      />
    </div>
  );
};

export default SidebarHeader;
