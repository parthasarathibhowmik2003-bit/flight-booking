import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function askTravelAssistant(query: string, flightContext?: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the SkyBound International Airport AI Assistant. 
      Answer queries concisely and professionally. If provided, use flight context.
      User query: ${query}
      ${flightContext ? `Context: ${flightContext}` : ''}`,
      config: {
        systemInstruction: "You are a premium airport concierge. Be helpful, formal, and accurate.",
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am currently offline. Please visit our information desk at Terminal 1.";
  }
}
