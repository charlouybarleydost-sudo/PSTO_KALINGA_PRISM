import { ProjectLocation } from "../../presentation/map-view/mapViewContract";

export class ProjectRepositoryImpl {
  async getProjects(): Promise<ProjectLocation[]> {
    const response = await fetch("/projects.json"); // or /mocks/projects.json
    if (!response.ok) {
      throw new Error("Failed to load projects.json");
    }
    return response.json();
  }
}
