import React, { useState } from "react";
import { 
  X, MapPin, Briefcase, CheckCircle2, Clock, 
  AlertCircle, Building2, Navigation, Maximize2, 
  FileText, Calendar
} from "lucide-react";

interface ProjectLocation {
  proj_id: string | number;
  proj_loc: number;
  org_name: string;
  proj_type: string;
  proj_name: string;
  proj_desc: string;
  start_date: string | null;
  end_date: string | null;
  proj_municipality: string;
  proj_address: string;
  sector: string;
  status: "on-going" | "graduated" | "terminated";
  latitude: number;
  longitude: number;
  img_url: string | null;
}

interface ProjectDetailModalProps {
  project: ProjectLocation | null;
  onClose: () => void;
}

export const ProjectDetailModal = ({ project, onClose }: ProjectDetailModalProps) => {
  const [isMaximized, setIsMaximized] = useState(false);

  if (!project) return null;

  const getStatusConfig = (status: string) => {
    switch (status?.toLowerCase()) {
      case "graduated":
        return { 
          color: "bg-gradient-to-r from-emerald-500 to-green-500", 
          badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
          icon: <CheckCircle2 size={14} />, 
          label: "Graduated" 
        };
      case "on-going":
        return { 
          color: "bg-gradient-to-r from-blue-500 to-indigo-500", 
          badge: "bg-blue-50 text-blue-700 border-blue-200",
          icon: <Clock size={14} />, 
          label: "On-Going" 
        };
      case "terminated":
        return { 
          color: "bg-gradient-to-r from-red-500 to-rose-500", 
          badge: "bg-red-50 text-red-700 border-red-200",
          icon: <AlertCircle size={14} />, 
          label: "Terminated" 
        };
      default:
        return { 
          color: "bg-gradient-to-r from-slate-500 to-gray-500", 
          badge: "bg-slate-50 text-slate-600 border-slate-200",
          icon: <AlertCircle size={14} />, 
          label: "Unknown" 
        };
    }
  };

  const status = getStatusConfig(project.status);

  return (
    <>
      {/* Full Screen Image Portal */}
      {isMaximized && project.img_url && (
        <div 
          className="fixed inset-0 z-[10000] bg-black/95 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsMaximized(false)}
        >
      
          <img 
            src={project.img_url} 
            className="max-w-full max-h-full object-contain rounded-l shadow-2xl animate-in zoom-in-95 duration-300" 
            alt="Project Full View" 
          />
        </div>
      )}

      <div 
        className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4" 
        onClick={onClose}
      >
        <div 
          className="bg-white shadow-2xl w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[88vh] overflow-hidden flex flex-col rounded-t-3xl sm:rounded-2xl animate-in slide-in-from-bottom sm:zoom-in-95 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Mobile Drag Handle */}
          <div className="sm:hidden flex justify-center pt-3 pb-1">
            <div className="w-10 h-1 bg-gray-300 rounded-full"></div>
          </div>

          {/* Hero Image Section */}
          <div className="relative p-4 sm:p-5 bg-gradient-to-br from-gray-50 to-gray-100">
            {project.img_url ? (
              <div className="relative h-48 sm:h-56 overflow-hidden bg-gray-200 rounded-lg shadow-lg">
                <img 
                  src={project.img_url} 
                  className="w-full h-full object-cover" 
                  alt="Project" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                <button 
                  onClick={() => setIsMaximized(true)}
                  className="absolute top-3 right-3 p-2 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-xl text-white transition-all hover:scale-105"
                >
                  <Maximize2 size={16} />
                </button>

                <div className="absolute top-3 left-1/2 -translate-x-1/2">
               
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <div className="px-2.5 py-1 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                      <span className="text-white text-[10px] font-bold uppercase tracking-wide">
                        {project.sector || "Uncategorized"}
                      </span>
                    </div>
                     <div className="px-2.5 py-1 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                      <span className="text-white text-[10px] font-bold uppercase tracking-wide">
                          {project.status}
                      </span>
                    </div>
          
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black text-white leading-tight drop-shadow-lg line-clamp-2">
                    {project.proj_name}
                  </h1>
                </div>
              </div>
            ) : (
              <div className={`h-48 sm:h-56 rounded-2xl shadow-lg flex flex-col items-center justify-center ${status.color}`}>
                <Briefcase size={40} className="text-white/30" strokeWidth={1.5} />
                <span className="text-white/50 text-[10px] mt-2 font-bold uppercase tracking-wider">No Image</span>
                <button 
                  onClick={onClose} 
                  className="absolute top-4 left-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white"
                >
                  <X size={20} />
                </button>
              </div>
            )}
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto grow custom-scrollbar bg-gray-50">
            <div className="p-4 sm:p-5 space-y-4">
              
              {/* Description */}
              {project.proj_desc && (
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
                      <FileText size={16} />
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Overview</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-sm">
                    {project.proj_desc}
                  </p>
                </div>
              )}

              {/* Project Timeline */}
              {(project.start_date || project.end_date) && (
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-4 shadow-sm border border-orange-100">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-orange-100 rounded-lg text-orange-600">
                      <Calendar size={16} />
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Project Timeline</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-orange-100">
                      <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wide block mb-1">Start Date</span>
                      <span className="text-sm font-bold text-gray-900 font-mono">{project.start_date || "Not Set"}</span>
                    </div>
                    <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-orange-100">
                      <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wide block mb-1">End Date</span>
                      <span className="text-sm font-bold text-gray-900 font-mono">{project.end_date || "Ongoing"}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Info Grid */}
              <div className="grid grid-cols-1 gap-3">
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600">
                      <Building2 size={16} />
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Organization</h3>
                  </div>
                  <div className="space-y-2.5">
                    <InfoRow label="Agency" value={project.org_name} />
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3 text-green-600">
                    <div className="p-1.5 bg-green-50 rounded-lg">
                      <MapPin size={16} />
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Location</h3>
                  </div>
                  <div className="space-y-2.5">
                    <InfoRow label="Municipality" value={project.proj_municipality} />
                    {project.proj_address && <InfoRow label="Address" value={project.proj_address} />}
                    <InfoRow 
                      label="Coordinates" 
                      value={`${project.latitude?.toFixed(4)}, ${project.longitude?.toFixed(4)}`} 
                      mono 
                    />
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3 text-purple-600">
                    <div className="p-1.5 bg-purple-50 rounded-lg">
                      <Navigation size={16} />
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">System Metadata</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <InfoRow label="Project ID" value={project.proj_id} mono compact />
                    <InfoRow label="Location ID" value={project.proj_loc} mono compact />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Close Footer */}
          <div className="px-5 py-4 border-t border-gray-200 bg-white">
            <button 
              onClick={onClose} 
              className="w-full py-3 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all shadow-lg active:scale-[0.98]"
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const InfoRow = ({ label, value, mono, compact }: { label: string, value: string | number, mono?: boolean, compact?: boolean }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">{label}</span>
    <span className={`text-sm font-semibold text-gray-900 ${mono ? 'font-mono text-xs' : ''} ${compact ? 'truncate' : ''}`}>
      {value || "---"}
    </span>
  </div>
);