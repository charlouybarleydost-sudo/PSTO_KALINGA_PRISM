import { useState, useEffect } from "react";
import { UpdateMarkerModalProps, ProjectLocation } from "./updateMakerModalContract";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

export const useUpdateMarkerModalViewModel = (props: UpdateMarkerModalProps) => {
  const [state, setState] = useState({
    title: "",
    description: "",
    municipality: "",
    address: "",
    sector: "",
    status: "on-going" as "on-going" | "graduated" | "terminated",
    startDate: "",
    endDate: "",
    orgName: "",
    imageFile: null as File | null,
    previewUrl: null as string | null,
    uploading: false,
  });

  // Initialize form when project changes
  useEffect(() => {
    if (!props.project) return;

    setState({
      title: props.project.proj_name || "",
      description: props.project.proj_desc || "",
      municipality: props.project.proj_municipality || "",
      address: props.project.proj_address || "",
      sector: props.project.sector || "",
      status: props.project.status || "on-going",
      startDate: props.project.start_date || "",
      endDate: props.project.end_date || "",
      orgName: props.project.org_name || "",
      imageFile: null,
      previewUrl: props.project.img_url || null,
      uploading: false,
    });
  }, [props.project]);

  // Update preview when new file is selected
  useEffect(() => {
    if (!state.imageFile) return;

    const url = URL.createObjectURL(state.imageFile);
    setState((prev) => ({ ...prev, previewUrl: url }));

    return () => URL.revokeObjectURL(url);
  }, [state.imageFile]);

  const setField = (field: keyof typeof state, value: any) => {
    setState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!props.project) return;
    if (!state.title || !state.sector || !state.municipality) {
      alert("Please fill in Project Name, Sector, and Municipality.");
      return;
    }

    setField("uploading", true);

    try {
      let imgUrl = state.previewUrl;

      // Upload to Firebase if a new file is selected
      if (state.imageFile) {
        const storage = getStorage();
        const fileRef = ref(storage, `projects/${Date.now()}-${state.imageFile.name}`);
        await uploadBytes(fileRef, state.imageFile);
        imgUrl = await getDownloadURL(fileRef);
      }

      const updatedProject: ProjectLocation = {
        ...props.project,
        proj_name: state.title,
        proj_desc: state.description,
        proj_municipality: state.municipality,
        proj_address: state.address,
        sector: state.sector,
        status: state.status,
        org_name: state.orgName,
        start_date: state.startDate || null,
        end_date: state.endDate || null,
        img_url: imgUrl,
      };

      await props.onSubmit(updatedProject);
      props.onClose();
    } catch (err: any) {
      alert(err.message || "Failed to update project.");
    } finally {
      setField("uploading", false);
    }
  };

  return { state, setField, handleSubmit };
};
