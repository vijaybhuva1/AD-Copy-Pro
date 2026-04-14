import { GoogleGenAI, Type } from "@google/genai";
import { AdInputs, AdCopyOutput } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateAdCopy(inputs: AdInputs): Promise<AdCopyOutput> {
  const prompt = `
    You are an expert Digital Marketing Strategist and High-Converting Ad Copywriter with 10+ years of experience in Meta Ads (Facebook & Instagram) and Google Ads.
    
    Generate HIGH-CONVERTING, SCROLL-STOPPING, and SALES-DRIVEN ad copy based on these parameters:
    
    1. Product/Service Name: ${inputs.productName}
    2. Target Audience: ${inputs.targetAudience}
    3. Location: ${inputs.location || 'Not specified'}
    4. Language: ${inputs.language}
    5. Ad Objective: ${inputs.objective}
    6. Key Features or Benefits: ${inputs.features}
    7. Offer: ${inputs.offer}
    8. Tone: ${inputs.tone}
    
    WRITING RULES:
    - Keep language simple and persuasive
    - Avoid generic phrases
    - Use power words (Free, Limited, Proven, Boost, etc.)
    - Adapt tone based on input
    - If Gujarati selected → write fully in Gujarati
    - If Hinglish → mix Hindi + English naturally
    - Make content platform-friendly (Meta + Google Ads)
    
    ADVANCED OPTIMIZATION:
    - If "Leads" objective → focus on urgency + trust
    - If "Sales" → focus on offer + benefits
    - If "Awareness" → focus on storytelling + curiosity
    - Add local relevance if location is provided
    - Add numbers/statistics if possible
    - Use conversational style
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          primaryText: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3 variations of primary text"
          },
          headlines: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "5 variations of headlines (max 40 chars)"
          },
          descriptions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "2 variations of descriptions"
          },
          hooks: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3 variations of scroll-stopping hooks"
          },
          ctaOptions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "5 variations of CTA options"
          }
        },
        required: ["primaryText", "headlines", "descriptions", "hooks", "ctaOptions"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Failed to generate ad copy. Please try again.");
  }
}
