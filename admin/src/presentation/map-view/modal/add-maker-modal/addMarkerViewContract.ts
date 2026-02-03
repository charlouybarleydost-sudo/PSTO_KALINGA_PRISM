import { ProjectLocation } from "../../mapViewContract";

export type AddMarkerFormData = {
  title: string;
  description: string;
  municipality: string;
  address: string;
  sector: string;
  status: "on-going" | "graduated" | "terminated";
  startDate: string;
  endDate: string;
  orgName: string;
  imageFile: File | null;
};

const formatDateToMMDDYY = (dateString: string): string => {
  if (!dateString) return "not set";

  const date = new Date(dateString);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);

  return `${month}-${day}-${year}`;
};

export const mapToProjectLocation = (
  data: AddMarkerFormData,
  img_url: string | null
): Omit<ProjectLocation, "proj_id"> => {
  return {
    proj_loc: 0,
    org_name: data.orgName.trim() || "Unknown",
    proj_name: data.title.trim(),
    proj_desc: data.description.trim(),
    proj_municipality: data.municipality.trim() || "Unknown",
    proj_address: data.address.trim() || "",
    sector: data.sector || "Unknown",
    status: data.status,
    start_date: formatDateToMMDDYY(data.startDate),
    end_date: formatDateToMMDDYY(data.endDate),
    latitude: 0,
    longitude: 0,
    img_url,
  };
};
