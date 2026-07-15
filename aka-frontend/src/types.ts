export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  minimumOrder: number;
  customizationAvailable: boolean;
  features?: string[];
  materials?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  industry: string;
  image: string;
  productsSupplied: string[];
  quantity: number;
  completionDate: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface ContactSubmitData {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

export interface QuoteSubmitData {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  productNeeded: string;
  estimatedQuantity: number;
  preferredDeliveryDate: string;
  message: string;
  logoAttached?: boolean;
}
