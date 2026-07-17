import api from "./api";
import { QuoteSubmitData } from "../types";

export const quoteService = {
  submitQuote: async (data: QuoteSubmitData): Promise<{ success: boolean; message: string; quoteReference?: string }> => {
    // Validate inputs
    if (!data.companyName || !data.contactPerson || !data.email) {
      return {
        success: false,
        message: "Please fill out all required company and contact coordinator details."
      };
    }

    try {
      const payload = {
        fullName: data.contactPerson,
        email: data.email,
        companyName: data.companyName,
        phone: data.phone,
        projectName: "Corporate Bulk Purchase",
        productName: data.productNeeded,
        targetQuantity: data.estimatedQuantity,
        message: data.message,
        logoUrl: ""
      };

      const response = await api.post("/api/quotes", payload);
      if (response.data && response.data.success) {
        const savedQuote = response.data.data;
        return {
          success: true,
          message: `Quote request compiled successfully! Our corporate accounts division is preparing your custom pricing spreadsheet and digital vector mockups.`,
          quoteReference: `RFQ-2026-${savedQuote.id}`
        };
      } else {
        return {
          success: false,
          message: response.data.message || "Failed to submit quote request."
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

