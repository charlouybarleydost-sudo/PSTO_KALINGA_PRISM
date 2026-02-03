import React, { useState } from "react";
import { 
  X, MapPin, Briefcase, CheckCircle2, Clock, 
  AlertCircle, Building2, Pencil, Trash2, 
  AlertTriangle, Navigation, Maximize2, FileText, Calendar
} from "lucide-react";

interface ProjectLocation {
  proj_id: string | number;
  proj_loc: number;
  org_name: string;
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
  onUpdate?: (project: ProjectLocation) => void;
  onDelete?: (id: string | number) => void;
}

export const ProjectDetailModal = ({ project, onClose, onUpdate, onDelete }: ProjectDetailModalProps) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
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
          <button className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
            <X size={24} />
          </button>
          <img 
            src={project.img_url} 
            className="max-w-full max-h-full object-contain rounded-xl shadow-2xl animate-in zoom-in-95 duration-300" 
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

          {/* Hero Image Section with Padding */}
          <div className="relative p-4 sm:p-5 bg-gradient-to-br from-gray-50 to-gray-100">
            {project.img_url ? (
              <div className="relative h-48 sm:h-56 overflow-hidden bg-gray-200 rounded-lg shadow-lg">
                <img 
                  src={project.img_url} 
                  className="w-full h-full object-cover" 
                  alt="Project" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                {/* Maximize Button */}
                <button 
                  onClick={() => setIsMaximized(true)}
                  className="absolute top-3 right-3 p-2 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-xl text-white transition-all hover:scale-105"
                >
                  <Maximize2 size={16} />
                </button>


                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <div className="px-2.5 py-1 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                      <span className="text-white text-[10px] font-bold uppercase tracking-wide">
                        {project.sector || "Uncategorized"}
                      </span>
                    </div>
                    <div className="px-2.5 py-1 bg-white/20 backdrop-blur-sm uppercase rounded-lg border border-white/30">
                      <span className="text-white text-[10px] font-bold">
                  {status.label}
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
              </div>
            )}
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto grow custom-scrollbar bg-gray-50">
            <div className="p-4 sm:p-5 space-y-4">
              
              {/* Description Section */}
              {project.proj_desc && (
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-blue-50 rounded-lg">
                      <FileText size={16} className="text-blue-600" />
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
                    <div className="p-1.5 bg-orange-100 rounded-lg">
                      <Calendar size={16} className="text-orange-600" />
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Project Timeline</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {project.start_date && (
                      <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-orange-100">
                        <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wide block mb-1">Start Date</span>
                        <span className="text-sm font-bold text-gray-900 font-mono">{project.start_date}</span>
                      </div>
                    )}
                    {project.end_date && (
                      <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-orange-100">
                        <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wide block mb-1">End Date</span>
                        <span className="text-sm font-bold text-gray-900 font-mono">{project.end_date}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Compact Info Grid */}
              <div className="grid grid-cols-1 gap-3">
                
                {/* Organization Card */}
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-indigo-50 rounded-lg">
                      <Building2 size={16} className="text-indigo-600" />
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Organization</h3>
                  </div>
                  <div className="space-y-2.5">
                    <InfoRow label="Agency" value={project.org_name} />
              
                  </div>
                </div>

                {/* Location Card */}
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-green-50 rounded-lg">
                      <MapPin size={16} className="text-green-600" />
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Location</h3>
                  </div>
                  <div className="space-y-2.5">
                    <InfoRow label="Municipality" value={project.proj_municipality} />
                    {project.proj_address && (
                      <InfoRow label="Address" value={project.proj_address} />
                    )}
                    <InfoRow 
                      label="Coordinates" 
                      value={`${project.latitude?.toFixed(4) || "0.0000"}, ${project.longitude?.toFixed(4) || "0.0000"}`} 
                      mono 
                    />
                  </div>
                </div>

                {/* System Info */}
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-purple-50 rounded-lg">
                      <Navigation size={16} className="text-purple-600" />
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide">System Data</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <InfoRow label="Project ID" value={project.proj_id} mono compact />
               
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Compact Action Footer */}
          <div className="px-4 sm:px-5 py-3.5 border-t border-gray-200 bg-white">
            {!showDeleteConfirm ? (
              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
                <button 
                  onClick={() => setShowDeleteConfirm(true)} 
                  className="order-2 sm:order-1 text-[10px] font-bold text-gray-400 hover:text-red-600 transition-colors uppercase tracking-wider flex items-center justify-center sm:justify-start gap-1.5 py-2 sm:py-0"
                >
                  <Trash2 size={14} /> Delete
                </button>
                <div className="order-1 sm:order-2 flex gap-2 w-full sm:w-auto">
                  <button 
                    onClick={onClose} 
                    className="flex-1 sm:flex-none px-5 py-2.5 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all"
                  >
                    Close
                  </button>
                  <button 
                    onClick={() => onUpdate?.(project)} 
                    className="flex-1 sm:flex-none px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-200 rounded-lg flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Pencil size={14} /> Edit
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-red-600 font-bold">
                  <AlertTriangle size={16} />
                  <span className="text-xs uppercase tracking-wide">Confirm Delete?</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setShowDeleteConfirm(false)} 
                    className="flex-1 sm:flex-none px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => onDelete?.(project.proj_id)} 
                    className="flex-1 sm:flex-none px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-lg transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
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
      {value}
    </span>
  </div>
);