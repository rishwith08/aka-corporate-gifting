import api from "./api";
import { Product } from "../types";

export const productService = {
  getProducts: async (category: string, searchTerm: string): Promise<Product[]> => {
    // Align "bags" alias to official "laptop-bags" seeder slug
    const normalizedCategory = category === "bags" ? "laptop-bags" : category;

    const params: any = {
      size: 100
    };
    if (normalizedCategory && normalizedCategory !== "all") {
      params.category = normalizedCategory;
    }
    if (searchTerm && searchTerm.trim() !== "") {
      params.search = searchTerm.trim();
    }

    const response = await api.get("/api/products", { params });
    const content = response.data?.data?.content || [];
    return content.map(mapProduct);
  },

  getProductById: async (id: string): Promise<Product | undefined> => {
    try {
      const response = await api.get(`/api/products/${id}`);
      if (response.data && response.data.success) {
        return mapProduct(response.data.data);
      }
      return undefined;
    } catch (e) {
      console.error(`Failed to load product ${id}`, e);
      return undefined;
    }
  }
};

const mapProduct = (p: any): Product => ({
  id: String(p.id),
  name: p.name || "",
  description: p.description || "",
  category: p.categorySlug || "",
  image: p.images && p.images.length > 0 ? p.images[0].imageUrl : "",
  minimumOrder: p.minimumOrder || 0,
  customizationAvailable: p.customizationAvailable || false,
  features: p.features ? p.features.split(";").map((f: string) => f.trim()) : [],
  materials: p.materials || ""
});

