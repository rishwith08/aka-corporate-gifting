import { ContactSubmitData } from "../types";

export const contactService = {
  submitContact: async (data: ContactSubmitData): Promise<{ success: boolean; message: string }> => {
    // Simulate API network latency
    await new Promise((resolve) => setTimeout(resolve, 800));

    console.log("Corporate Inquiry Submitted:", data);

    // Validate inputs
    if (!data.name || !data.email || !data.message) {
      return {
        success: false,
        message: "Please fill out all required fields: Name, Email, and Message."
      };
    }

    return {
      success: true,
      message: `Thank you, ${data.name}. Your corporate inquiry has been submitted successfully. An AKA representative will reach out to you at ${data.email} within 2 hours.`
    };
  }
};
