export interface LandingStats {
  totalProjects: number;
  totalMunicipalities: number;
  setupProjects: number;
}

export interface UseLandingPageViewModel {
  stats: LandingStats;
  isLoading: boolean;
}
