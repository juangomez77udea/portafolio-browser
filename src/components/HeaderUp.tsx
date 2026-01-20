import React from 'react';
import { BiSolidArchive } from "react-icons/bi";
import { VscChromeMinimize, VscChromeClose } from "react-icons/vsc";

const HeaderUp = () => {
      return (
            <header className="h-12 w-full flex items-center justify-between px-3 bg-[#0c0c0c]">
                  <div className="flex items-center h-full">
                        <div className="p-2 text-gray-400 hover:text-white cursor-pointer transition-colors">
                              <BiSolidArchive size={20} />
                        </div>
                        <div className="w-px h-6 bg-white/20 mx-2"></div>
                        <div className="bg-[#2b2a33] h-9 px-4 rounded-lg flex items-center gap-2 border border-white/5 min-w-40">
                              <span className="text-sm font-medium text-gray-200">Elevator Pitch</span>
                        </div>
                  </div>
                  <div className="flex-1"></div>
                  <div className="flex items-center gap-6 px-2">
                        <button className="text-gray-400 hover:text-white transition-colors">
                              <VscChromeMinimize size={18} />
                        </button>
                        <button className="text-gray-400 hover:text-red-500 transition-colors">
                              <VscChromeClose size={18} />
                        </button>
                  </div>
            </header>
      );
};

export default HeaderUp;