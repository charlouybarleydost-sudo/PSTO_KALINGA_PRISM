import { storage } from "../../../../data/firebase/firebase.storage";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { AddMarkerFormData, mapToProjectLocation } from "./addMarkerViewContract";
import { ProjectLocation } from "../../mapViewContract";

export const submitAddMarker = async (
  formData: AddMarkerFormData,
  onSubmit: (project: Omit<ProjectLocation, "proj_id">) => void
) => {
  if (!formData.title.trim()) {
    throw new Error("Title is required");
  }

  let img_url: string | null = null;

  if (formData.imageFile) {
    const imageRef = ref(
      storage,
      `projects/${Date.now()}-${formData.imageFile.name}`
    );

    await uploadBytes(imageRef, formData.imageFile);
    img_url = await getDownloadURL(imageRef);
  }

  const mappedProject = mapToProjectLocation(formData, img_url);

  onSubmit(mappedProject);
};
