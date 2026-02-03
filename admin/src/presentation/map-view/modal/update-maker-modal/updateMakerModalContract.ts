export interface ProjectLocation {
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

export interface UpdateMarkerModalProps {
  isOpen: boolean;
  project: ProjectLocation | null;
  onClose: () => void;
  onSubmit: (updatedProject: ProjectLocation) => Promise<void> | void;
}

export const sectorOptions = [
  "Agriculture",
  "Engineering",
  "Food Processing",
  "Furniture",
  "Handicrafts",
  "Healthcare",
  "ICT",
  "Others",
];

export const kalingaMunicipalities = [
  "Balbalan",
  "Lubuagan",
  "Pasil",
  "Pinukpuk",
  "Rizal",
  "Tanudan",
  "Tinglayan",
  "Tabuk City",
];
