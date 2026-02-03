import type { ProjectLocation } from "../mapViewContract";

export type ViewMode = "status" | "type";

export interface MapProps {
  projects: ProjectLocation[];
  selectedProject: ProjectLocation | null;
  center: [number, number];
  zoom: number;

  onSelectProject: (project: ProjectLocation) => void;
  onResetSelection: () => void;

  viewMode: ViewMode;
}
