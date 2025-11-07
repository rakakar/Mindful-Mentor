
import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

// FIX: Aligned with @google/genai guidelines for API key handling.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateTopicIdeas = async (subject: string): Promise<string[]> => {
  try {
    // FIX: Simplified prompt by removing JSON formatting instructions, as this is now handled by the API config.
    const prompt = `Generate a list of 5 creative and engaging topic ideas for teaching ${subject} to school students. The topics should be concise, just the titles.`;

    // FIX: Updated to use responseSchema for robust JSON output, following @google/genai best practices.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
          responseMimeType: 'application/json',
          responseSchema: {
              type: Type.ARRAY,
              items: {
                  type: Type.STRING,
                  description: 'A single, concise topic idea.'
              }
          }
      }
    });
    
    // FIX: response.text is now a guaranteed JSON string, so no more manual string cleaning is needed.
    const ideas = JSON.parse(response.text);
    return Array.isArray(ideas) ? ideas : [];
  } catch (error) {
    console.error("Error generating topic ideas:", error);
    return ["Failed to generate ideas. Please check your API key and try again."];
  }
};