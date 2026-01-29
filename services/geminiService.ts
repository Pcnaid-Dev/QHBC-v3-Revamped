import { GoogleGenAI } from "@google/genai";
import { AIModuleType } from "../types";

// NOTE: Using the requested model gemini-3-pro-image-preview for high quality
// and gemini-2.5-flash-image for speed if needed.

const apiKey = process.env.API_KEY || ''; // Accessed from environment

const ai = new GoogleGenAI({ apiKey });

export interface GenerateImageParams {
  base64Image: string;
  module: AIModuleType;
  promptText: string;
  fastMode?: boolean;
}

const MODULE_PROMPTS: Record<AIModuleType, string> = {
  makeup: "Apply a [STYLE] makeup look. Focus on the face. Maintain skin texture realism. Keep identity.",
  nails: "Change the nail color/style to [STYLE]. Focus on the hands. Keep skin tone natural.",
  hair_style: "Change the hairstyle to [STYLE]. Keep the face exactly the same. Realistic hair texture.",
  hair_color: "Change the hair color to [STYLE]. Keep the hairstyle and face exactly the same.",
  lashes: "Add [STYLE] eyelashes. Natural volume. Keep eyes realistic.",
  bridal: "Apply a complete bridal look with [STYLE] makeup and hair. Elegant, glowing, white dress hint if visible.",
  skin: "Smooth the skin texture, remove blemishes. Keep it looking natural, not plastic. [STYLE] finish.",
  wrinkle: "Softly reduce wrinkles. Keep the face looking age-appropriate but refreshed.",
  smile: "Brighten teeth naturally. Do not change lip shape significantly.",
};

export const generateBeautyEdit = async (params: GenerateImageParams): Promise<string> => {
  if (!apiKey) throw new Error("API Key is missing.");

  const modelName = params.fastMode ? 'gemini-2.5-flash-image' : 'gemini-3-pro-image-preview';
  
  const basePrompt = MODULE_PROMPTS[params.module] || "Enhance this image based on: [STYLE]";
  const finalPrompt = basePrompt.replace('[STYLE]', params.promptText) + 
    " The input is a real person. Output must be a high-quality, photorealistic image maintaining the person's identity. Do not alter background significantly unless asked.";

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [
          {
            text: finalPrompt,
          },
          {
            inlineData: {
              mimeType: 'image/png', // Assuming PNG or JPEG input, usually SDK handles conversion if we pass base64
              data: params.base64Image
            }
          }
        ]
      },
      config: {
        // Image generation config
        imageConfig: {
            aspectRatio: "1:1", // Defaulting to square for profile/selfie consistency
            imageSize: params.fastMode ? undefined : "1K" 
        }
      }
    });

    // Extract image
    // The response structure for images usually contains inlineData in the parts
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) throw new Error("No content generated.");

    const imagePart = parts.find(p => p.inlineData);
    
    if (imagePart && imagePart.inlineData && imagePart.inlineData.data) {
        return imagePart.inlineData.data;
    }
    
    throw new Error("No image data found in response.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const getConsultation = async (query: string): Promise<string> => {
    if (!apiKey) throw new Error("API Key is missing.");
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `You are an expert beauty consultant at "Queen Hair Beauty Center". 
            Advise the client briefly and professionally. Recommend services like 'Royal Haircut', 'Brazilian Protein', 'Bridal Package'.
            Client Query: ${query}`,
        });
        return response.text || "I recommend visiting us for a consultation!";
    } catch (error) {
        console.error("Chat Error", error);
        return "We are having trouble connecting to the AI consultant. Please call us directly.";
    }
}