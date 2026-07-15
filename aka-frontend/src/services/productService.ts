import { Product } from "../types";
import { mockProducts } from "../data/mockData";

export const productService = {
  getProducts: async (category: string, searchTerm: string): Promise<Product[]> => {
    // Simulate API network latency
    await new Promise((resolve) => setTimeout(resolve, 300));

    let filtered = [...mockProducts];

    // Align "bags" alias to official "laptop-bags" seeder slug
    const normalizedCategory = category === "bags" ? "laptop-bags" : category;

    if (normalizedCategory && normalizedCategory !== "all") {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === normalizedCategory.toLowerCase()
      );
    }

    if (searchTerm && searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.materials?.toLowerCase().includes(term) ||
          p.features?.some((f) => f.toLowerCase().includes(term))
      );
    }

    return filtered;
  },

  getProductById: async (id: string): Promise<Product | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 150));
    return mockProducts.find((p) => p.id === id);
  }
};
