import { Project } from "../types";
import { mockProjects } from "../data/mockData";

export const projectService = {
  getProjects: async (): Promise<Project[]> => {
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 300));
    return [...mockProjects];
  }
};
