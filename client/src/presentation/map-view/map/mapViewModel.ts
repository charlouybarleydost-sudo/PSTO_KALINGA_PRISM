import type { ProjectLocation } from "../mapViewContract";
import type { ViewMode } from "./mapContract";

/* ---------- STATUS CONFIG ---------- */

export const getStatusConfig = (status: string) => {
  const s = status?.toLowerCase().trim() || "";

  if (s === "graduated" || s === "completed") {
    return { color: "#22c55e" };
  }

  if (s === "on-going" || s === "ongoing") {
    return { color: "#f59e0b" };
  }

  if (s === "terminated") {
    return { color: "#ef4444" };
  }

  return { color: "#64748b" };
};

/* ---------- TYPE CONFIG ---------- */

export const getTypeConfig = (type: string) => {
  const t = type?.toLowerCase().trim() || "";

  if ( t.includes("agri") || t.includes("farm")) {
    return { icon: "/markers/agriculture.png" };
  }

  if (t.includes("engineering")) {
    return { icon: "/markers/engineering.png" };
  }

  if (t.includes("food processing") || t.includes("food")) {
    return { icon: "/markers/food.png" };
  }

  if (t.includes("furniture")) {
    return { icon: "/markers/furniture.png" };
  }

  if (t.includes("handicraft") || t.includes("craft")) {
    return { icon: "/markers/handicrafts.png" };
  }

  if (t.includes("healthcare") || t.includes("health") || t.includes("medical")) {
    return { icon: "/markers/health.png" };
  }

  if (t.includes("ict") || t.includes("technology") || t.includes("tech")) {
    return { icon: "/markers/ict.png" };
  }

  if (t.includes("others") || t.includes("other")) {
    return { icon: "/markers/others.png" };
  }

  return { icon: "/markers/default.png" };
};

/* ---------- ICON DESCRIPTOR (PURE) ---------- */

export type StatusIconDescriptor = {
  kind: "status";
  color: string;
  animated: boolean;
};

export type TypeIconDescriptor = {
  kind: "type";
  iconUrl: string;
};

export type IconDescriptor =
  | StatusIconDescriptor
  | TypeIconDescriptor;

export const getIconDescriptor = (
  project: ProjectLocation,
  viewMode: ViewMode
): IconDescriptor => {
  if (viewMode === "status") {
    const config = getStatusConfig(project.status);

    return {
      kind: "status",
      color: config.color,
      animated: project.status?.toLowerCase().trim() !== "terminated",
    };
  }

  const config = getTypeConfig(project.sector);

  return {
    kind: "type",
    iconUrl: config.icon,
  };
};
