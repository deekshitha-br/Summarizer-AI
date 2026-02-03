
import { GoogleGenAI, Type } from "@google/genai";
import { Summary } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateSummary = async (transcript: string, wordCount: number): Promise<Summary> => {
  const ai = getAI();
  const prompt = `
    Using only the following YouTube video transcript, generate a structured summary.
    The detailed summary portion should be approximately ${wordCount} words long.
    
    TRANSCRIPT:
    ${transcript}
    
    Format the output as a valid JSON object with the following structure:
    {
      "title": "A concise title for the video",
      "keyTakeaways": ["point 1", "point 2", "point 3"],
      "detailedSummary": "The comprehensive summary text..."
    }
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          keyTakeaways: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          detailedSummary: { type: Type.STRING }
        },
        required: ['title', 'keyTakeaways', 'detailedSummary']
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    throw new Error("Failed to parse AI response");
  }
};

export const answerQuestion = async (transcript: string, question: string): Promise<string> => {
  const ai = getAI();
  const prompt = `
    You are an AI assistant that answers questions strictly using the provided YouTube video transcript.
    
    Rules:
    - Do NOT use external knowledge.
    - If the answer is not present in the transcript, say: "This is not mentioned in the video."
    - Keep answers short, precise, and professional.
    
    TRANSCRIPT:
    ${transcript}
    
    QUESTION:
    ${question}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt
  });

  return response.text || "I'm sorry, I couldn't generate an answer.";
};
