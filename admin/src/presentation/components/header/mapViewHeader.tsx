import React from "react";
import en from "../../../locales/en/appStrings.json"
interface HeaderProps {
  onSearch: (query: string) => void;
}

export const MapViewHeader: React.FC<HeaderProps> = ({ onSearch }) => {
  return (
    <header className="h-16 md:h-20 w-full bg-[#003366] text-white flex items-center justify-between px-4 md:px-8 z-[1100] relative shadow-lg">
      
      {/* 1. Logo Section: Compact on mobile */}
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
          {/* Hidden on mobile to save space */}
          <p className="hidden md:block text-[10px] text-blue-200 font-medium uppercase tracking-[0.2em] mt-1">
            Project Monitoring
          </p>
        </div>
      </div>

      {/* 2. Search Section: Fluid width, smaller padding on mobile */}
      <div className="flex-1 max-w-2xl px-3 md:px-10">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 md:pl-4 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 md:h-4 md:w-4 text-blue-300 group-focus-within:text-[#003366]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input 
            type="text" 
            placeholder="Search projects..."
            className="w-full bg-white/10 border border-white/20 rounded-lg md:rounded-xl py-1.5 md:py-2.5 pl-9 md:pl-11 pr-3 md:pr-5 text-xs md:text-sm transition-all outline-none 
                       focus:bg-white focus:text-slate-900 focus:ring-4 focus:ring-blue-500/20 placeholder:text-blue-200/50"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>

      {/* 3. Actions Section: Icon only on mobile */}
      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        <div className="hidden lg:flex flex-col items-end mr-2">
          <span className="text-[10px] font-bold text-blue-200 uppercase">PSTO Region CAR</span>
          <span className="text-[9px] text-white/60">v1.2.0</span>
        </div>
        
        <button className="p-1.5 md:p-2 hover:bg-white/10 rounded-full transition-colors border border-white/10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>
    </header>
  );
};