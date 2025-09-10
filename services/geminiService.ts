
import { GoogleGenAI, Type } from "@google/genai";
import { Flashcard, QuizQuestion, SummaryLevel } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const model = "gemini-2.5-flash";

export const extractTextFromImage = async (base64Image: string, mimeType: string): Promise<string> => {
  try {
    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: mimeType,
      },
    };
    const textPart = { text: "Extract all text from this image. If the text is handwritten, do your best to transcribe it accurately. Present the output as clean, formatted text." };
    
    const response = await ai.models.generateContent({
      model,
      contents: { parts: [imagePart, textPart] },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error extracting text from image:", error);
    throw new Error("Failed to extract text from the image.");
  }
};

export const summarizeText = async (text: string, level: SummaryLevel): Promise<string> => {
    try {
        const prompt = `Summarize the following text into a ${level}. The summary should be clear, well-structured, and easy to study from.\n\nText:\n${text}`;
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error summarizing text:", error);
        throw new Error("Failed to generate summary.");
    }
};

export const generateFlashcards = async (text: string): Promise<Flashcard[]> => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: `Based on the following text, generate a set of 5 to 10 flashcards. Each flashcard should have a clear question and a concise answer. Format the output as a JSON array of objects, where each object has "question" and "answer" properties.\n\nText:\n${text}`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            question: { type: Type.STRING },
                            answer: { type: Type.STRING },
                        },
                        required: ["question", "answer"],
                    },
                },
            },
        });

        const jsonString = response.text.trim();
        return JSON.parse(jsonString) as Flashcard[];
    } catch (error) {
        console.error("Error generating flashcards:", error);
        throw new Error("Failed to generate flashcards.");
    }
};


export const generateQuiz = async (text: string): Promise<QuizQuestion[]> => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: `Based on the following text, create a multiple-choice quiz with 5 questions. Each question should have 4 options, with one correct answer. Format the output as a JSON array of objects. Each object must have a "question", an array of "options", and the "correctAnswer".\n\nText:\n${text}`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            question: { type: Type.STRING },
                            options: {
                                type: Type.ARRAY,
                                items: { type: Type.STRING },
                            },
                            correctAnswer: { type: Type.STRING },
                        },
                        required: ["question", "options", "correctAnswer"],
                    },
                },
            },
        });

        const jsonString = response.text.trim();
        return JSON.parse(jsonString) as QuizQuestion[];
    } catch (error) {
        console.error("Error generating quiz:", error);
        throw new Error("Failed to generate quiz.");
    }
};
