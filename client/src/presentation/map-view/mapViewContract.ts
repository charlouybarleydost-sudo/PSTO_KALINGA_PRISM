export interface ProjectLocation {
  proj_id: number;
  proj_loc: number;
  org_name: string;
  proj_type: string;
  proj_name: string;
  proj_desc: string;
  start_date: string | null;      // <-- add this
  end_date: string | null;        // <-- add this
  proj_municipality: string;
  proj_address: string;
  sector: string;
  status: "graduated" | "on-going" | "terminated";
  latitude: number;
  longitude: number;
  img_url: string | null;
}


export interface MapViewState {
  projects: ProjectLocation[];
  filteredProjects: ProjectLocation[];
  selectedProject: ProjectLocation | null;
  isLoading: boolean;
  searchQuery: string;
  mapConfig: {
    center: [number, number];
    zoom: number;
  };
}

export interface IMapViewModel {
  state: MapViewState;
  handleSearch: (query: string) => void;
  selectProject: (project: ProjectLocation) => void;
  resetMap: () => void;
  addProject: (project: Omit<ProjectLocation, "proj_id">) => Promise<void>;
}
