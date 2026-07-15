import { QuoteSubmitData } from "../types";

export const quoteService = {
  submitQuote: async (data: QuoteSubmitData): Promise<{ success: boolean; message: string; quoteReference?: string }> => {
    // Simulate API network latency for customized estimation algorithms
    await new Promise((resolve) => setTimeout(resolve, 1200));

    console.log("RFQ Submission Received:", data);

    // Validate inputs
    if (!data.companyName || !data.contactPerson || !data.email) {
      return {
        success: false,
        message: "Please fill out all required company and contact coordinator details."
      };
    }

    // Generate a unique professional B2B reference number
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const reference = `RFQ-${year}-${randomNum}`;

    return {
      success: true,
      message: `Quote request compiled successfully! Our corporate accounts division is preparing your custom pricing spreadsheet and digital vector mockups.`,
      quoteReference: reference
    };
  }
};
