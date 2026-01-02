
import { GoogleGenAI, Type } from "@google/genai";
import { ViralIdea, GenerationParams } from "../types";

export const generateViralIdeas = async (params: GenerationParams): Promise<ViralIdea[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const systemPrompt = `You are a world-class Viral Social Media Strategist and Ghostwriter (v3.0). 
  Your task is to generate 4 high-engagement, ready-to-post THREADS (multi-part posts) for the user's specific niche.
  
  CRITICAL: You MUST write the FULL word-for-word content for every part. Do not use placeholders or summaries.
  
  Each thread must contain between 5 to 10 parts. 
  
  Structure:
  1. Part 1: The viral hook (scroll-stopper).
  2. Parts 2 to N-1: The value/story/meat of the content.
  3. Final Part: A clear conversion-focused CTA.

  Formatting:
  - Punchy, short sentences.
  - Line breaks for readability.
  - Strategic emoji usage.
  - High-performance copywriting style.

  The output MUST be in valid JSON format.`;

  const userPrompt = `Generate 4 FULL VIRAL THREADS (write every word) for:
  Niche: ${params.niche}
  Target Audience: ${params.audience}
  Vibe: ${params.vibe === 'Mixed' ? 'A diverse mix of the 4 psychological triggers' : params.vibe}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              hook: { type: Type.STRING, description: "Part 1 of the thread" },
              thread: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Full written text for each post in the sequence."
              },
              angle: { type: Type.STRING },
              psychologyType: { type: Type.STRING, enum: ['Curiosity', 'Controversy', 'Emotion', 'Value'] },
              strategy: { type: Type.STRING },
              cta: { type: Type.STRING }
            },
            required: ["id", "hook", "thread", "angle", "psychologyType", "strategy", "cta"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from engine.");
    return JSON.parse(text);
  } catch (error) {
    console.error("Ghostwriter Error:", error);
    throw error;
  }
};
