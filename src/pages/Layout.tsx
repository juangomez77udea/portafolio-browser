import React from 'react';
import HeaderUp from '../components/HeaderUp';
import HeaderDown from '../components/HeaderDown';
import Slide from '../components/Slide';
import MiddleSection from '../components/MiddleSection';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import { VscChromeClose, VscChromeMinimize } from "react-icons/vsc";

interface BrowserProps {
      onClose?: () => void;
}

const Layout = () => {
      return (

            <div className="flex flex-col h-200 w-full bg-[#1c1b22] text-[#fbfbfe] overflow-hidden">

                  {/* Contenedor interno con bordes redondeados */}
                  <div className="flex flex-col flex-1 bg-[#0c0c0c] rounded-xl border border-white/10 overflow-hidden shadow-2xl">
                        <HeaderUp />
                        <HeaderDown />

                        <main className="flex flex-1 overflow-hidden bg-[#1c1b22] p-4 gap-4">
                              <Slide />
                              <MiddleSection />
                        </main>

                        <Footer />
                  </div>
            </div>
      );
};

export default Layout;