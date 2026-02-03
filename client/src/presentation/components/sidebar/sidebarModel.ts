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
    const t = type?.toLowerCase() || "";

    if (t.includes("agri") || t.includes("farm")) return "text-green-600 bg-green-50";
    if (t.includes("engineering") || t.includes("infra")) return "text-blue-600 bg-blue-50";
    if (t.includes("food")) return "text-orange-600 bg-orange-50";
    if (t.includes("health")) return "text-red-600 bg-red-50";
    if (t.includes("education")) return "text-purple-600 bg-purple-50";

    return "text-slate-600 bg-slate-50";
  }
}
