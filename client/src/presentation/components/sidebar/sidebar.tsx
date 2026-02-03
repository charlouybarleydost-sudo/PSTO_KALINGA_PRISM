import React, { useState } from "react";
import { SidebarProps } from "./sidebarContract";
import { SidebarModel } from "./sidebarModel";
import { Layers, ChevronLeft, MapPin, Building2 } from "lucide-react";

export const Sidebar: React.FC<SidebarProps> = ({
  projects,
  selectedProjectId,
  onProjectClick,
  onReset,
  isOpen: externalIsOpen,
  onToggle,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(true);
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

  const handleToggle = () => {
    const next = !isOpen;
    onToggle ? onToggle(next) : setInternalIsOpen(next);
  };

  const sidebarWidth = 384; // Sidebar width in px

  return (
    <div className="relative h-full z-[1001]">
      {/* Sidebar */}
      <aside
        className={`fixed top-16 md:top-20 bottom-0 left-0 z-[1001] bg-white border-r border-slate-200 flex flex-col shadow-xl transition-transform duration-350`}
        style={{
          width: sidebarWidth,
          transform: isOpen ? "translateX(0)" : `translateX(-${sidebarWidth}px)`,
        }}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200 bg-white flex-shrink-0">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Layers size={20} className="text-white" />
            </div>
            <div>
              <h2 className="font-black text-slate-800 text-sm uppercase tracking-wide">
                Kalinga Projects
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {projects.length} Active Locations
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Projects List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {projects.map((project) => {
            const isSelected = selectedProjectId === project.proj_id;
            const statusInfo = SidebarModel.getStatusInfo(project.status);
            const typeColor = SidebarModel.getTypeColor(project.proj_type);
            const isTerminated = project.status?.toLowerCase() === "terminated";

            return (
              <div
                key={project.proj_id}
                onClick={() => onProjectClick(project)}
                className={`group relative p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  isSelected
                    ? "border-indigo-500 bg-indigo-50 shadow-lg scale-[1.02]"
                    : "border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md"
                }`}
              >
                {/* Top Row */}
                <div className="flex justify-between items-start mb-3">
                  <span
                    className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                      isSelected ? "bg-indigo-600 text-white" : typeColor
                    }`}
                  >
                    {project.proj_type}
                  </span>
                  <div className={`relative ${!isTerminated ? "animate-pulse" : ""}`}>
                    <div
                      className={`h-3 w-3 rounded-full ${statusInfo.color} ${
                        isSelected ? `ring-2 ring-offset-2 ${statusInfo.ring}` : ""
                      }`}
                    />
                  </div>
                </div>

                {/* Project Name */}
                <h3
                  className={`text-sm font-bold mb-3 ${
                    isSelected
                      ? "text-indigo-900"
                      : "text-slate-800 group-hover:text-indigo-700"
                  }`}
                >
                  {project.proj_name}
                </h3>

                {/* Location */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <MapPin
                      size={12}
                      className={isSelected ? "text-indigo-600" : "text-slate-400"}
                    />
                    <span className="font-medium">{project.proj_municipality}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Building2
                      size={12}
                      className={isSelected ? "text-indigo-600" : "text-slate-400"}
                    />
                    <span className="truncate">{project.proj_address}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                    {project.sector}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wide ${statusInfo.color.replace(
                      "bg-",
                      "text-"
                    )}`}
                  >
                    {statusInfo.label}
                  </span>
                </div>

                {!isSelected && (
                  <div className="absolute inset-0 border-2 border-indigo-400 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                )}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Toggle Button synced with sidebar */}
      <button
        onClick={handleToggle}
        className="fixed top-1/2 z-[1002] -translate-y-1/2 bg-white border-2 border-slate-200 rounded-full p-2 shadow-lg transition-all duration-350 hover:scale-110"
        style={{
          left: isOpen ? sidebarWidth : 0,
          transform: isOpen
            ? "translateX(-50%) translateY(-50%)"
            : "translateX(-50%) translateY(-50%) rotate(180deg)",
        }}
      >
        <ChevronLeft size={18} className="text-slate-700" />
      </button>
    </div>
  );
};
