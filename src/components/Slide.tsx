import React from 'react';
import { FaBook } from "react-icons/fa";

const Slide = () => {
      const menuItems = [
            { text: "Presentación" },
            { text: "Mi aporte como ingeniero" },
            { text: "Full Stack Developer con ADN de Auditor & QA" },
            { text: "Descargar CV" },
      ];

      return (
            <aside className="w-80 h-full">
                  <div className="bg-[#2E373C]/70 backdrop-blur-md rounded-2xl p-8 h-full border border-white/5 shadow-xl">
                        <h2 className="text-[#4A90E2] text-2xl font-bold mb-10 tracking-tight">
                              Elevator Pitch:
                        </h2>
                        <nav className="flex flex-col gap-10">
                              {menuItems.map((item, index) => (
                                    <button key={index} className="flex items-center gap-5 text-left group">
                                          <div className="text-[#4A90E2] text-4xl shrink-0"><FaBook /></div>
                                          <span className="text-white text-base font-semibold leading-snug group-hover:text-[#4A90E2] transition-colors">
                                                {item.text}
                                          </span>
                                    </button>
                              ))}
                        </nav>
                  </div>
            </aside>
      );
};

export default Slide;