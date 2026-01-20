import React from 'react';
import { LiaCopyrightSolid } from "react-icons/lia";

const Footer = () => {
      return (
            <footer className="h-10 w-full border-t border-white/5 bg-[#0c0c0c] flex items-center justify-center gap-2">
                  <LiaCopyrightSolid className="text-gray-400" size={16} />
                  <span className="text-sm text-gray-400 font-medium tracking-wide">
                        Todos los derechos reservados 2025
                  </span>
            </footer>
      );
};

export default Footer;