import { GoogleGenerativeAI } from "@google/generative-ai";

const ai = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const generateProjectProposal = async (projectDetails: string): Promise<string> => {
  if (!import.meta.env.VITE_GEMINI_API_KEY) {
    throw new Error("API Key is missing. Please configure the environment.");
  }

  try {
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });

    const response = await model.generateContent(`
      You are a senior technical consultant for "NovaTech Solutions".
      A potential client says: "${projectDetails}".

      Please provide a brief, professional 150-word response including:
      - Acknowledgment
      - Tech stack suggestion
      - CTA to schedule a meeting
    `);

    return response.response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate proposal. Please try again.");
  }
};
