// MapLegend.tsx

import { Info, ChevronUp, MessageCircle } from "lucide-react";
import { useState } from "react";
import { ChatView } from "../../map-view/ai-chat/chatView";

interface MapLegendProps {
  sidebarOpen?: boolean;
}

export const MapLegend: React.FC<MapLegendProps> = ({
  sidebarOpen = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <div
        className={`fixed bottom-0 right-0 z-[1000] transition-all duration-50 ${
          sidebarOpen ? "left-96 max-lg:left-0" : "left-0"
        }`}
      >
        {/* Toggle Legend Button */}
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 left-6 max-sm:bottom-4 max-sm:left-4 bg-white rounded-full p-3 max-sm:p-2 shadow-lg border-2 border-slate-200 hover:border-indigo-500 transition-all"
          >
            <Info
              size={20}
              className="text-slate-700 max-sm:w-5 max-sm:h-5"
            />
          </button>
        )}

        {/* AI Chat Button */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="fixed bottom-6 right-6 max-sm:bottom-4 max-sm:right-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-4 max-sm:p-3 shadow-lg border-2 border-indigo-500 transition-all z-[1001] group"
        >
          <MessageCircle
            size={24}
            className="group-hover:scale-110 transition-transform max-sm:w-5 max-sm:h-5"
          />
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none max-sm:hidden">
            Ask AI Assistant
          </span>
        </button>

        {/* Footer Card */}
        {isOpen && (
          <div className="bg-white border-t-2 border-slate-200 shadow-2xl">
            <div className="max-w-7xl mx-auto px-6 py-5 max-sm:px-4 max-sm:py-4">
              
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Info size={18} className="text-indigo-600" />
                  <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">
                    Map Legend
                  </h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-slate-600 transition-colors p-1"
                >
                  <ChevronUp size={20} />
                </button>
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Project Types */}
                <div>
                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">
                    Project Types
                  </h4>

                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 max-sm:grid-cols-1">
                    
                    {/* Agriculture */}
                    <LegendItem
                      icon="/markers/agriculture.png"
                      label="Agriculture"
                    />

                    {/* Engineering */}
                    <LegendItem
                      icon="/markers/engineering.png"
                      label="Engineering"
                    />

                    {/* Food Processing */}
                    <LegendItem
                      icon="/markers/food.png"
                      label="Food Processing"
                    />

                    {/* Furniture */}
                    <LegendItem
                      icon="/markers/furniture.png"
                      label="Furniture"
                    />

                    {/* Handicrafts */}
                    <LegendItem
                      icon="/markers/handicrafts.png"
                      label="Handicrafts"
                    />

                    {/* Healthcare */}
                    <LegendItem
                      icon="/markers/health.png"
                      label="Healthcare"
                    />

                    {/* ICT */}
                    <LegendItem
                      icon="/markers/ict.png"
                      label="ICT"
                    />
                  </div>
                </div>

                {/* Project Status */}
                <div>
                  <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">
                    Project Status
                  </h4>

                  <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                    
                    <StatusItem
                      color="bg-emerald-500"
                      label="Graduated"
                      pulsing
                    />

                    <StatusItem
                      color="bg-amber-500"
                      label="On-going"
                      pulsing
                    />

                    <StatusItem
                      color="bg-rose-500"
                      label="Terminated"
                    />

                 
                  </div>

                  <p className="text-xs text-slate-500 italic mt-3">
                    * Pulsing markers indicate active projects
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <ChatView
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
      />
    </>
  );
};

/* ---------- Small Reusable Components ---------- */

const LegendItem = ({
  icon,
  label,
}: {
  icon: string;
  label: string;
}) => (
  <div className="flex items-center gap-3">
    <img
      src={icon}
      alt={label}
      className="w-7 h-7 object-contain flex-shrink-0"
    />
    <span className="text-sm text-slate-700">{label}</span>
  </div>
);

const StatusItem = ({
  color,
  label,
  pulsing = false,
}: {
  color: string;
  label: string;
  pulsing?: boolean;
}) => (
  <div className="flex items-center gap-3">
    <div className="relative flex-shrink-0">
      <div
        className={`w-4 h-4 rounded-full ${color} border-2 border-white shadow-md`}
      />
      {pulsing && (
        <div
          className={`absolute inset-0 rounded-full ${color} opacity-40 animate-ping`}
        />
      )}
    </div>
    <span className="text-sm text-slate-700">{label}</span>
  </div>
);
