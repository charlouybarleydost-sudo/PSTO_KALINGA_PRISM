import React from "react";
import {
  UpdateMarkerModalProps,
  sectorOptions,
  kalingaMunicipalities,
} from "./updateMakerModalContract";
import { useUpdateMarkerModalViewModel } from "./updateMakerModalModel";

export const UpdateMarkerModal = ({
  isOpen,
  onClose,
  project,
  ...props
}: UpdateMarkerModalProps) => {
  const { state, setField, handleSubmit } =
    useUpdateMarkerModalViewModel({ isOpen, onClose, project, ...props });

  if (!isOpen || !project) return null;

  const handleClose = () => {
    onClose();
  };

  const labelClass =
    "block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 ml-1";

  const inputClass =
    "w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm bg-gray-50/50 focus:bg-white shadow-sm hover:border-gray-300";

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-6"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-t-[2.5rem] sm:rounded-3xl shadow-2xl w-full max-w-4xl h-[92vh] sm:h-auto max-h-[90vh] overflow-hidden flex flex-col animate-in slide-in-from-bottom sm:zoom-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Indicator */}
        <div className="sm:hidden flex justify-center pt-4">
          <div className="w-12 h-1.5 bg-gray-200 rounded-full"></div>
        </div>

        {/* Header */}
        <div className="px-8 py-6 border-b flex justify-between items-center bg-white sticky top-0 z-10">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-gray-800 tracking-tight">
              Update Project
            </h2>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
              <p className="text-sm text-gray-400 font-medium">
                Editing Project #{project.proj_loc}
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-3 hover:bg-gray-100 rounded-2xl transition-all text-gray-400 hover:text-red-500 group"
          >
            <svg
              className="w-6 h-6 transform group-hover:rotate-90 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-8 py-8 overflow-y-auto grow custom-scrollbar bg-white">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6">
            {/* Project Name */}
            <div className="md:col-span-12">
              <label className={labelClass}>Project Name</label>
              <input
                type="text"
                value={state.title}
                onChange={(e) => setField("title", e.target.value)}
                className={`${inputClass} text-lg font-semibold`}
                placeholder="Official Project Title..."
              />
            </div>

            {/* Left Column */}
            <div className="md:col-span-6 space-y-6">
              <div>
                <label className={labelClass}>Primary Sector</label>
                <select
                  value={state.sector}
                  onChange={(e) => setField("sector", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select Category</option>
                  {sectorOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Organization</label>
                <input
                  type="text"
                  value={state.orgName}
                  onChange={(e) => setField("orgName", e.target.value)}
                  className={inputClass}
                  placeholder="e.g. Technology Grant"
                />
              </div>

              <div>
                <label className={labelClass}>Operational Status</label>
                <select
                  value={state.status}
                  onChange={(e) =>
                    setField("status", e.target.value as any)
                  }
                  className={`${inputClass} font-bold appearance-none cursor-pointer ${
                    state.status === "on-going"
                      ? "text-blue-600"
                      : state.status === "graduated"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  <option value="on-going">ON-GOING</option>
                  <option value="graduated">GRADUATED</option>
                  <option value="terminated">TERMINATED</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Start Date (Optional)</label>
                <input
                  type="date"
                  value={state.startDate}
                  onChange={(e) => setField("startDate", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="md:col-span-6 space-y-6">
              <div>
                <label className={labelClass}>Municipality</label>
                <select
                  value={state.municipality}
                  onChange={(e) =>
                    setField("municipality", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Select Municipality</option>
                  {kalingaMunicipalities.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Street / Barangay Address</label>
                <input
                  type="text"
                  value={state.address}
                  onChange={(e) => setField("address", e.target.value)}
                  className={inputClass}
                  placeholder="Complete local address"
                />
              </div>

              <div>
                <label className={labelClass}>
                  Project Image Attachment
                </label>
                <div className="relative h-[46px]">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setField(
                        "imageFile",
                        e.target.files ? e.target.files[0] : null
                      )
                    }
                    className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                  />
                  <div
                    className={`absolute inset-0 z-10 border border-gray-200 rounded-xl bg-gray-50 flex items-center px-4 transition-all ${
                      state.imageFile
                        ? "bg-blue-50 border-blue-200"
                        : ""
                    }`}
                  >
                    <svg
                      className="w-5 h-5 text-gray-400 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16"
                      />
                    </svg>
                    <span className="text-sm truncate text-gray-600">
                      {state.imageFile
                        ? state.imageFile.name
                        : state.previewUrl
                        ? "Change photo..."
                        : "Select photo..."}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className={labelClass}>End Date (Optional)</label>
                <input
                  type="date"
                  value={state.endDate}
                  onChange={(e) => setField("endDate", e.target.value)}
                  className={inputClass}
                  min={state.startDate}
                />
              </div>
            </div>

            {/* Description */}
            <div className="md:col-span-12">
              <label className={labelClass}>Detailed Description</label>
              <textarea
                value={state.description}
                onChange={(e) =>
                  setField("description", e.target.value)
                }
                className={`${inputClass} resize-none min-h-[120px]`}
                placeholder="Provide a comprehensive summary..."
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-6 border-t bg-gray-50/80 flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleClose}
            disabled={state.uploading}
            className="order-2 sm:order-1 flex-1 py-4 rounded-2xl font-bold text-gray-600 bg-white border border-gray-200 hover:bg-gray-100 hover:shadow-sm transition-all active:scale-[0.98]"
          >
            Discard Changes
          </button>

          <button
            onClick={handleSubmit}
            disabled={state.uploading}
            className="order-1 sm:order-2 flex-[1.5] py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-xl shadow-blue-200 disabled:opacity-50 transition-all active:scale-[0.98] flex items-center justify-center"
          >
            {state.uploading
              ? "Processing Upload..."
              : "Update Data"}
          </button>
        </div>
      </div>
    </div>
  );
};
