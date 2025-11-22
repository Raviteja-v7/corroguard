import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is not defined in the environment.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

export const generateCorrosionImage = async (corrosionName: string, material: string): Promise<string | null> => {
  try {
    // Enhanced prompt for scientific visualization
    const prompt = `Create a photorealistic, high-resolution scientific macro visualization of ${corrosionName} affecting a ${material} surface. 
    Focus on the specific texture and color changes associated with this corrosion mechanism. 
    Lighting should be dramatic but reveal surface details clearly. 
    The image should look like a microscopic or close-up inspection photo used in engineering failure analysis reports. 
    1:1 aspect ratio.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
    });

    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      const parts = candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;

  } catch (error) {
    console.error("Error generating corrosion image:", error);
    throw error;
  }
};

export const streamChatResponse = async (
  history: { role: string; parts: { text: string }[] }[],
  userMessage: string
): Promise<AsyncGenerator<string>> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are a Senior Corrosion Engineer and Materials Scientist. Your goal is to assist engineers and students in understanding corrosion mechanisms, material selection, and failure analysis. Provide technical, accurate, and practical advice. Use concise formatting with bullet points where appropriate. Maintain a professional, helpful tone."
      },
      history: history,
    });

    const result = await chat.sendMessageStream({ message: userMessage });
    
    async function* generator() {
        for await (const chunk of result) {
             const c = chunk as GenerateContentResponse;
             if (c.text) {
                 yield c.text;
             }
        }
    }
    return generator();

  } catch (error) {
    console.error("Error in chat stream:", error);
    throw error;
  }
};