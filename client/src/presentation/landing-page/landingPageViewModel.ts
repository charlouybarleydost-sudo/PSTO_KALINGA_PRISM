import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { rtdb } from "../../data/firebase/realTime.datasources";

export interface LandingStats {
  totalProjects: number;
}

export interface UseLandingPageViewModel {
  stats: LandingStats;
  isLoading: boolean;
}

export const useLandingPageViewModel = (): UseLandingPageViewModel => {
  const [stats, setStats] = useState<LandingStats>({
    totalProjects: 0,
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const projectsRef = ref(rtdb, "projects");

    const unsubscribe = onValue(projectsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setIsLoading(false);
        return;
      }

      const projects = Object.values(data) as any[];

      setStats({
        totalProjects: projects.length,
      });

      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return {
    stats,
    isLoading,
  };
};
