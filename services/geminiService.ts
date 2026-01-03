
// Use GoogleGenAI and Type from @google/genai as per guidelines
import { GoogleGenAI, Type } from "@google/genai";

/**
 * Generates a modern website structure using Google Gemini API.
 * Uses gemini-3-pro-preview as it is better suited for complex coding and logic tasks.
 */
export const generateWebsiteStructure = async (prompt: string) => {
  // Use process.env.API_KEY directly in the named parameter object
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Generate a modern website structure for the following idea: ${prompt}. 
    Provide the response in a structured JSON format containing 'html', 'css', 'js', and a brief 'explanation'.
    Use Tailwind classes for styling within the HTML.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          html: { type: Type.STRING, description: "HTML content using Tailwind classes" },
          css: { type: Type.STRING, description: "Additional CSS if needed" },
          js: { type: Type.STRING, description: "Client-side JavaScript" },
          explanation: { type: Type.STRING, description: "Short explanation of the choices made" }
        },
        required: ["html", "css", "js", "explanation"]
      }
    }
  });

  // Access .text property directly (not a method) and handle potential undefined values
  const text = response.text;
  if (!text) {
    throw new Error("No response received from the model.");
  }

  return JSON.parse(text);
};
