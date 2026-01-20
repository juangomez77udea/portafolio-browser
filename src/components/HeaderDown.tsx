import React from 'react';
import {
      IoArrowBackOutline,
      IoArrowForwardOutline,
      IoReloadOutline,
      IoShieldOutline,
      IoLockClosed,
      IoStarOutline
} from "react-icons/io5";

const HeaderDown = () => {
      return (
            <nav className="h-25 w-full flex items-center px-4 bg-[#1c1b22] gap-4 border-b border-black/40">
                  <div className="flex items-center gap-5 text-gray-400">
                        <IoArrowBackOutline size={20} className="hover:text-white cursor-pointer" />
                        <IoArrowForwardOutline size={20} className="hover:text-white cursor-pointer" />
                        <IoReloadOutline size={20} className="hover:text-white cursor-pointer" />
                  </div>

                  <div className="flex-1 bg-[#2b2a33] h-9 rounded-lg flex items-center px-3 justify-between border border-white/5">
                        <div className="flex items-center gap-3">
                              <IoShieldOutline size={18} className="text-blue-400" />
                              <IoLockClosed size={14} className="text-gray-400" />
                              <span className="text-sm text-gray-200 ml-1">Portafolio Juan Carlos Gómez</span>
                        </div>
                        <IoStarOutline size={18} className="text-gray-400 hover:text-yellow-200" />
                  </div>
                  <div className="w-8"></div>
            </nav>
      );
};

export default HeaderDown;