import api from "./api";
import { Project } from "../types";

export const projectService = {
  getProjects: async (): Promise<Project[]> => {
    const response = await api.get("/api/projects", { params: { size: 100 } });
    const content = response.data?.data?.content || [];
    return content.map(mapProject);
  }
};

const mapProject = (pr: any): Project => ({
  id: String(pr.id),
  title: pr.title || "",
  description: pr.description || "",
  industry: pr.industry || "",
  image: pr.coverImageUrl || "",
  productsSupplied: [],
  quantity: pr.quantity || 0,
  completionDate: pr.completionDate || ""
});

