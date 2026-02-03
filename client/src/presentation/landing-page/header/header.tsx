import React from "react";
import en from "../../../locales/en/appStrings.json";

export const Header: React.FC = () => {
  return (
    <header className="h-16 md:h-20 w-full bg-[#003366] text-white flex items-center justify-between px-4 md:px-8 z-[1100] relative shadow-lg">
      
      {/* 1. Logo Section */}
      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        <img 
          src={en.auth.app.logo_sidebar} 
          alt="DOST Logo" 
          className="w-[45px] h-full object-contain"
          onError={(e) => {
            (e.target as any).src = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Department_of_Science_and_Technology_%28Philippines%29.svg/1200px-Department_of_Science_and_Technology_%28Philippines%29.svg.png";
          }}
        />

        <div className="flex flex-col justify-center">
          <h1 className="text-base md:text-lg font-black tracking-tighter leading-none flex items-center gap-1.5">
            PRISM <span className="bg-[#EE2A24] text-[8px] md:text-[10px] px-1.5 py-0.5 rounded">KALINGA</span>
          </h1>
          <p className="hidden md:block text-[10px] text-blue-200 font-medium uppercase tracking-[0.2em] mt-1">
           Project Real-time Information & Status Monitor
          </p>
        </div>
      </div>

      {/* 2. Actions Section */}
    <div className="flex items-center gap-2 md:gap-4 shrink-0">
        <div className="hidden lg:flex flex-col items-end mr-2">
          <span className="text-[10px] font-bold text-blue-200 uppercase">PSTO-Kalinga</span>
          <span className="text-[9px] text-white/60">v1.2.0</span>
        </div>
      </div>
    </header>
  );
};
