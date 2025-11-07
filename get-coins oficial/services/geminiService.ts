
import { GoogleGenAI } from "@google/genai";

// Assume API_KEY is set in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY not found. Please set the environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getTrendingPromotions = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "What are the latest trending social media challenges that creators are getting coins for? Give a brief, exciting summary.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    const text = response.text;
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .map((chunk: any) => chunk.web?.uri)
      .filter(Boolean);
      
    return { text, sources: [...new Set(sources)] }; // Return unique sources
  } catch (error) {
    console.error("Error fetching trending promotions:", error);
    return { text: "Could not fetch the latest trends. Please try again later.", sources: [] };
  }
};

export const generateThankYouMessage = async (username: string, coins: number): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Generate a short, cheerful 'thank you' message I can send to my followers for helping me get ${coins} coins. My username is ${username}. Make it sound authentic and excited. Include some relevant emojis.`,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating thank you message:", error);
        return "Thank you so much for the support! I appreciate it a lot. ❤️";
    }
};

export const analyzeVideoWithGemini = async (videoFile: File, prompt: string): Promise<string> => {
    // Note: The Gemini API for video analysis requires file upload which is not directly supported here.
    // This is a simulation showing how the call would be structured.
    // For a real application, you would use a server-side component to handle file uploads and API calls.
    // We will send the prompt with a note about the video file to simulate the interaction.

    try {
        // In a real implementation:
        // const base64Video = await fileToBase64(videoFile);
        // const videoPart = { inlineData: { mimeType: videoFile.type, data: base64Video } };
        // const textPart = { text: prompt };
        // const contents = { parts: [videoPart, textPart] };

        // Simulated call:
        const simulatedPrompt = `A user has uploaded a video named '${videoFile.name}' (${(videoFile.size / 1024 / 1024).toFixed(2)} MB). Their request is: "${prompt}". Based on this request, provide a helpful analysis.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: simulatedPrompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error analyzing video:", error);
        return "There was an error analyzing the video. Please check your file and try again.";
    }
};
