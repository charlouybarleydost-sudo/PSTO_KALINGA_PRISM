import { useState } from "react";
import { Map } from "./map/map";
import { AddMarkerModal } from "./modal/add-maker-modal/AddMarkerModal";
import { ProjectDetailModal } from "./../map-view/modal/project-detail-modal/projectDetailModal";
import { UpdateMarkerModal } from "./modal/update-maker-modal/updateMakerModal";
import { useMapViewModel } from "./mapViewModel";
import { MapViewHeader } from "./header/mapViewHeader";
import { Sidebar } from "../components/sidebar/sidebar";
import { MapLegend } from "../components/map-legend/mapLegend";
import { ProjectLocation } from "./mapViewContract";

export const MapView = () => {
  const {
    state,
    handleSearch,
    selectProject,
    resetMap,
    addProject,
    deleteProject,
    updateProject,
  } = useMapViewModel();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newMarkerPos, setNewMarkerPos] = useState<{ lat: number; lng: number } | null>(null);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectLocation | null>(null);

  const [viewMode, setViewMode] = useState<"status" | "type">("status");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const HEADER_HEIGHT = 80; // height of MapViewHeader

  const handleLongClick = (lat: number, lng: number) => {
    setNewMarkerPos({ lat, lng });
    setAddModalOpen(true);
  };

  const handleAddMarker = async (data: Omit<ProjectLocation, "proj_id">) => {
    if (!newMarkerPos) return;
    await addProject({ ...data, latitude: newMarkerPos.lat, longitude: newMarkerPos.lng });
    setAddModalOpen(false);
    setNewMarkerPos(null);
  };

  const handleDelete = async (id: number | string) => {
    await deleteProject(id);
    selectProject(null as any);
  };

  const handleEdit = (project: ProjectLocation) => {
    selectProject(null as any);
    setEditingProject(project);
    setTimeout(() => setIsUpdateOpen(true), 200);
  };

  const handleUpdateSubmit = async (updatedProject: ProjectLocation) => {
    await updateProject(updatedProject);
    setIsUpdateOpen(false);
    setEditingProject(null);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-50 overflow-hidden">
      {/* Header */}
      <MapViewHeader onSearch={handleSearch} />

      {/* Main content */}
      <div className="flex-1 flex relative">
        {/* Sidebar */}
        <Sidebar
          projects={state.filteredProjects ?? []}
          selectedProjectId={state.selectedProject?.proj_id}
          onProjectClick={selectProject}
          onReset={resetMap}
          isOpen={sidebarOpen}
          onToggle={setSidebarOpen}
        />

        {/* Map Area */}
        <main className="flex-1 relative">
          <Map
            projects={state.filteredProjects ?? []}
            selectedProject={state.selectedProject}
            center={state.mapConfig?.center ?? [16.5, 121.6]}
            zoom={state.mapConfig?.zoom ?? 8}
            onSelectProject={selectProject}
            onLongClick={handleLongClick}
            onResetSelection={() => selectProject(null as any)}
            viewMode={viewMode}
          />

          {/* Floating marker control */}
          <div
            className="fixed top-[100px] right-5 flex flex-col items-end gap-2 z-[2000]" 
            style={{ pointerEvents: "auto" }}
          >
            {menuOpen && (
              <div className="bg-white rounded-xl shadow-2xl border border-slate-200 p-1.5 min-w-[170px] animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-2 py-1 mb-1">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    Marker Mode
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <button
                    onClick={() => { setViewMode("status"); setMenuOpen(false); }}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                      viewMode === "status" ? "bg-slate-900 text-white" : "hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${viewMode === "status" ? "bg-green-400" : "bg-slate-300"}`} />
                    By Status
                  </button>
                  <button
                    onClick={() => { setViewMode("type"); setMenuOpen(false); }}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                      viewMode === "type" ? "bg-slate-900 text-white" : "hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${viewMode === "type" ? "bg-blue-400" : "bg-slate-300"}`} />
                    By Project Type
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`w-11 h-11 rounded-xl shadow-lg flex items-center justify-center border transition-all active:scale-90 ${
                menuOpen ? "bg-slate-900 border-slate-900 text-white" : "bg-white border-slate-200 text-slate-600"
              }`}
            >
              {menuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              )}
            </button>
          </div>

          {/* Modals */}
          <AddMarkerModal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} onSubmit={handleAddMarker} />
          {state.selectedProject && (
            <div className="z-[10000] relative">
              <ProjectDetailModal
                project={state.selectedProject ?? null}
                onClose={() => selectProject(null as any)}
                onDelete={handleDelete}
                onUpdate={handleEdit}
              />
            </div>
          )}
          <UpdateMarkerModal
            isOpen={isUpdateOpen}
            project={editingProject}
            onClose={() => { setIsUpdateOpen(false); setEditingProject(null); }}
            onSubmit={handleUpdateSubmit}
          />
        </main>
      </div>

      {/* Footer legend */}
      <MapLegend sidebarOpen={sidebarOpen} />
    </div>
  );
};
