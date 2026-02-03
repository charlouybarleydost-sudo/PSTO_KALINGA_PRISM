// src/components/sidebar/sidebar.model.ts

export interface SidebarStatusInfo {
  color: string;
  label: string;
  ring: string;
}

export class SidebarModel {
  static getStatusInfo(status?: string): SidebarStatusInfo {
    const s = status?.toLowerCase() || "";

    if (s === "graduated") {
      return { color: "bg-emerald-500", label: "Graduated", ring: "ring-emerald-200" };
    }

    if (s === "on-going" || s === "ongoing") {
      return { color: "bg-amber-500", label: "On-going", ring: "ring-amber-200" };
    }

    if (s === "terminated") {
      return { color: "bg-rose-500", label: "Terminated", ring: "ring-rose-200" };
    }

    return { color: "bg-slate-400", label: "Unknown", ring: "ring-slate-200" };
  }

  static getTypeColor(type?: string): string {

    return "text-slate-600 bg-slate-50";
  }
}
