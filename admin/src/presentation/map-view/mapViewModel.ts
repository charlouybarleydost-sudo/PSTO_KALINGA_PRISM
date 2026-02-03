import { useState, useCallback, useEffect } from "react";
import { ProjectLocation, MapViewState } from "./mapViewContract.js";
import { rtdb } from "../../data/firebase/realTime.datasources";
import { ref, onValue, push, set, remove, update } from "firebase/database";

const KALINGA_CENTER: [number, number] = [17.4484, 121.213];

export const useMapViewModel = () => {
  const [state, setState] = useState<MapViewState>({
    projects: [],
    filteredProjects: [],
    selectedProject: null,
    isLoading: true,
    searchQuery: "",
    mapConfig: { center: KALINGA_CENTER, zoom: 11 },
  });

  /* --------------------------------
     FETCH PROJECTS (REALTIME)
  -------------------------------- */
  useEffect(() => {
    const projectsRef = ref(rtdb, "projects");

    return onValue(projectsRef, (snapshot) => {
      const data = snapshot.val();

      const projects: ProjectLocation[] = data
        ? Object.entries(data).map(([key, value]: [string, any]) => ({
            ...value,
            proj_id: key, // Firebase key
          }))
        : [];

      setState((prev) => ({
        ...prev,
        projects,
        filteredProjects: projects,
        isLoading: false,
      }));
    });
  }, []);

  /* --------------------------------
     SEARCH
  -------------------------------- */
  const handleSearch = useCallback(
    (query: string) => {
      const q = query.toLowerCase();

      const filtered = state.projects.filter(
        (p) =>
          p.proj_name.toLowerCase().includes(q) ||
          p.proj_municipality.toLowerCase().includes(q)
      );

      setState((prev) => ({
        ...prev,
        searchQuery: query,
        filteredProjects: filtered,
      }));
    },
    [state.projects]
  );

  /* --------------------------------
     SELECT PROJECT
  -------------------------------- */
  const selectProject = useCallback((project: ProjectLocation | null) => {
    setState((prev) => ({
      ...prev,
      selectedProject: project,
      mapConfig: project
        ? { center: [project.latitude, project.longitude], zoom: 15 }
        : prev.mapConfig,
    }));
  }, []);

  /* --------------------------------
     ADD PROJECT
  -------------------------------- */
  const addProject = useCallback(
    async (project: Omit<ProjectLocation, "proj_id">) => {
      const newRef = push(ref(rtdb, "projects"));
      await set(newRef, project);
    },
    []
  );

  /* --------------------------------
     DELETE PROJECT
  -------------------------------- */
  const deleteProject = useCallback(async (firebaseKey: string | number) => {
    try {
      const projectRef = ref(rtdb, `projects/${firebaseKey}`);
      await remove(projectRef);
    } catch (error) {
      console.error("Delete Error:", error);
    }
  }, []);

  /* --------------------------------
     UPDATE PROJECT   FIX
  -------------------------------- */
  const updateProject = useCallback(
    async (updatedProject: ProjectLocation) => {
      try {
        if (!updatedProject.proj_id) return;

        const projectRef = ref(rtdb, `projects/${updatedProject.proj_id}`);

        // Remove proj_id before updating Firebase
        const { proj_id, ...dataToUpdate } = updatedProject;

        await update(projectRef, dataToUpdate);

        // Close modal after update
        selectProject(null);
      } catch (error) {
        console.error("Update Error:", error);
      }
    },
    [selectProject]
  );

  /* --------------------------------
     RETURN
  -------------------------------- */
  return {
    state,
    handleSearch,
    selectProject,
    resetMap: () => selectProject(null),
    addProject,
    deleteProject,
    updateProject, 
  };
};
