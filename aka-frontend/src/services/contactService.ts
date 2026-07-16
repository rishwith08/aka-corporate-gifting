import api from "./api";
import { ContactSubmitData } from "../types";

export const contactService = {
  submitContact: async (data: ContactSubmitData): Promise<{ success: boolean; message: string }> => {
    // Validate inputs
    if (!data.name || !data.email || !data.message) {
      return {
        success: false,
        message: "Please fill out all required fields: Name, Email, and Message."
      };
    }

    try {
      const payload = {
        fullName: data.name,
        email: data.email,
        companyName: data.company,
        phone: data.phone,
        subject: "General B2B Inquiry",
        message: data.message
      };

      const response = await api.post("/api/contact", payload);
      if (response.data && response.data.success) {
        return {
          success: true,
          message: `Thank you, ${data.name}. Your corporate inquiry has been submitted successfully. An AKA representative will reach out to you at ${data.email} within 2 hours.`
        };
      } else {
        return {
          success: false,
          message: response.data.message || "Failed to submit inquiry."
        };
      }
    } catch (e: any) {
      return {
        success: false,
        message: e.response?.data?.message || "Network connection failure."
      };
    }
  }
};

