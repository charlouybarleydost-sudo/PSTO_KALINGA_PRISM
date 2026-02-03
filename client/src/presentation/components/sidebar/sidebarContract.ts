// src/components/sidebar/sidebar.contract.ts

import { ProjectLocation } from "../../map-view/mapViewContract";

export interface SidebarProps {
  /** List of projects to render */
  projects: ProjectLocation[];

  /** Currently selected project id */
  selectedProjectId?: number | string;

  /** Fired when a project card is clicked */
  onProjectClick: (project: ProjectLocation) => void;

  /** Reset map / sidebar selection */
  onReset: () => void;

  /** Optional controlled open state */
  isOpen?: boolean;

  /** Optional toggle callback for controlled mode */
  onToggle?: (open: boolean) => void;
}
