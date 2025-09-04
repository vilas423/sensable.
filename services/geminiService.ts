import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResponse } from '../types';

// Fix: Initialize GoogleGenAI directly with the environment variable as per guidelines.
// This removes manual checks and insecure fallbacks for the API key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        description: {
            type: Type.STRING,
            description: "A detailed, narrative description of the entire scene for a visually impaired person. Focus on atmosphere, key elements, and spatial relationships."
        },
        objects: {
            type: Type.ARRAY,
            description: "An array of significant objects or elements in the scene.",
            items: {
                type: Type.OBJECT,
                properties: {
                    name: {
                        type: Type.STRING,
                        description: "The name of the object (e.g., 'Tree', 'Bench', 'Stairs')."
                    },
                    description: {
                        type: Type.STRING,
                        description: "A brief description of the object's state or location (e.g., 'A large oak tree on the left', 'Wet bench in the center')."
                    },
                    type: {
                        type: Type.STRING,
                        description: "The classification of the object.",
                        enum: ['obstacle', 'interactive', 'pathway', 'person', 'other']
                    }
                },
                required: ['name', 'description', 'type']
            }
        }
    },
    required: ['description', 'objects']
};


export const analyzeScene = async (base64Image: string, mimeType: string): Promise<AnalysisResponse> => {
    try {
        const imagePart = {
            inlineData: {
                data: base64Image,
                mimeType: mimeType,
            },
        };

        const textPart = {
            text: "Analyze this image for a visually impaired user. Provide a rich description and identify key objects, classifying them as obstacles, interactive elements, pathways, or others. Respond in the requested JSON format.",
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
            },
        });

        const jsonString = response.text;
        const result: AnalysisResponse = JSON.parse(jsonString);
        return result;

    } catch (error) {
        console.error("Error analyzing scene with Gemini API:", error);
        throw new Error("Failed to analyze the scene. Please check the console for more details.");
    }
};
