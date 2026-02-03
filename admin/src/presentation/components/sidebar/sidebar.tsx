import React, { useState, useEffect } from "react";
import { SidebarProps } from "./sidebarContract";
import { SidebarModel } from "./sidebarModel";
import { Layers, ChevronLeft, MapPin, Building2, LogOut } from "lucide-react";
import { FirebaseAuthRepository } from "../../../data/repositories-imp/auth.repository.firebase";
import { useNavigate } from "react-router-dom";
import { auth } from "../../../data/repositories-imp/authApiRepository";
import { onAuthStateChanged } from "firebase/auth";

export const Sidebar: React.FC<SidebarProps> = ({
  projects,
  selectedProjectId,
  onProjectClick,
  onReset,
  isOpen: externalIsOpen,
  onToggle,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(true);
  const [currentUser, setCurrentUser] = useState(auth.currentUser);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

  const repository = new FirebaseAuthRepository();
  const navigate = useNavigate();

  const sidebarWidth = 384;
  const HEADER_HEIGHT = 80;

  // Toggle sidebar open/close
  const handleToggle = () => {
    const next = !isOpen;
    onToggle ? onToggle(next) : setInternalIsOpen(next);
  };

  // Logout handler
  const handleLogout = async () => {
    try {
      await repository.logout();
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // Track Firebase session
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (!user) navigate("/");
    });
    return () => unsubscribe();
  }, [navigate]);

  return (
    <div className="relative h-full z-[1001]">
      {/* Sidebar container */}
      <div
        className="fixed bottom-0 overflow-hidden z-[1001]"
        style={{
          width: sidebarWidth,
          top: HEADER_HEIGHT,
          transform: isOpen ? "translateX(0)" : `translateX(-${sidebarWidth}px)`,
          transition: "transform 0.2s ease",
        }}
      >
        <aside className="h-full bg-white border-r border-slate-200 flex flex-col shadow-xl">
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

          {/* Project list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {projects.map((project) => {
              const isSelected = selectedProjectId === project.proj_id;
              const statusInfo = SidebarModel.getStatusInfo(project.status);
              const typeColor = SidebarModel.getTypeColor(project.sector);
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
                  <div className="flex justify-between items-start mb-3">
                    <span
                      className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                        isSelected ? "bg-indigo-600 text-white" : typeColor
                      }`}
                    >
                      {project.sector}
                    </span>
                    <div className={`relative ${!isTerminated ? "animate-pulse" : ""}`}>
                      <div
                        className={`h-3 w-3 rounded-full ${statusInfo.color} ${
                          isSelected ? `ring-2 ring-offset-2 ${statusInfo.ring}` : ""
                        }`}
                      />
                    </div>
                  </div>

                  <h3
                    className={`text-sm font-bold mb-3 ${
                      isSelected ? "text-indigo-900" : "text-slate-800 group-hover:text-indigo-700"
                    }`}
                  >
                    {project.proj_name}
                  </h3>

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

          {/* Logout Button */}
          {currentUser && (
            <div className="p-2 border-t border-slate-200 flex-shrink-0">
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="w-full flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 text-sm rounded-lg transition-all"
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          )}
        </aside>
      </div>

      {/* Toggle Button */}
      <button
        onClick={handleToggle}
        className="fixed top-[calc(50%+40px)] z-[1002] -translate-y-1/2 bg-white border-2 border-slate-200 rounded-full p-2 shadow-lg transition-all duration-300 hover:scale-110"
        style={{
          left: isOpen ? sidebarWidth : 0,
          transform: isOpen
            ? "translateX(-50%) translateY(-50%)"
            : "translateX(-50%) translateY(-50%) rotate(180deg)",
        }}
      >
        <ChevronLeft size={18} className="text-slate-700" />
      </button>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[3000]">
          <div className="bg-white rounded-xl p-6 w-[300px] shadow-2xl flex flex-col gap-4">
            <h3 className="text-lg font-bold text-slate-800">Confirm Logout</h3>
            <p className="text-sm text-slate-600">Are you sure you want to logout?</p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="px-3 py-1 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-3 py-1 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
