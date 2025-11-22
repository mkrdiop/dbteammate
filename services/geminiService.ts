import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini client
// Note: In a real app, ensure the key is loaded securely.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSqlFromNaturalLanguage = async (prompt: string, schemaContext: string): Promise<string> => {
  try {
    const systemInstruction = `
      You are a PostgreSQL expert. 
      Convert the user's natural language request into a valid SQL query.
      The database schema context is: ${schemaContext}.
      Only return the SQL query. Do not include markdown formatting or explanations.
      If the request is dangerous (DROP, DELETE without WHERE), return a warning comment.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        maxOutputTokens: 500,
        temperature: 0.2,
      }
    });

    return response.text?.trim() || "-- Could not generate SQL";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate SQL. Please try again.");
  }
};