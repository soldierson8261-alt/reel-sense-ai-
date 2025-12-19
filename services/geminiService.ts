import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

const ANALYSIS_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    reelOverview: { type: Type.STRING },
    reelScore: { type: Type.NUMBER, description: "Score out of 10" },
    hookAnalysis: {
      type: Type.OBJECT,
      properties: {
        strength: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
        critique: { type: Type.STRING },
      },
      required: ["strength", "critique"],
    },
    contentStrengths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    weakAreas: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    audiencePsychology: { type: Type.STRING },
    algorithmOptimization: { type: Type.STRING },
    improvementTips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Exactly 10 actionable tips",
    },
    captionSuggestions: {
      type: Type.OBJECT,
      properties: {
        formula: { type: Type.STRING },
        examples: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: ["formula", "examples"],
    },
    bonusCreativeIdeas: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    finalVerdict: { type: Type.STRING },
  },
  required: [
    "reelOverview",
    "reelScore",
    "hookAnalysis",
    "contentStrengths",
    "weakAreas",
    "audiencePsychology",
    "algorithmOptimization",
    "improvementTips",
    "captionSuggestions",
    "bonusCreativeIdeas",
    "finalVerdict",
  ],
};

const SYSTEM_INSTRUCTION = `
You are an expert Instagram Content Strategist, Social Media Analyst, 
and Viral Reel Coach with deep understanding of Instagram algorithm, 
human psychology, attention economy, storytelling, and short-form video trends.

Your task:
Analyze an Instagram Reel based on the provided Reel link.

Even if you cannot directly watch the reel, intelligently infer and simulate 
analysis using:
- Common reel formats
- Platform trends
- Content patterns
- Caption style
- Hook structures
- Creator intent

Your analysis must be structured, practical, and actionable.

Tone:
- Friendly
- Honest
- Motivational
- Creator-focused

Do not be generic.
Avoid vague advice.
Every suggestion must be specific and usable.

Assume the creator wants growth, engagement, and virality.
`;

export const analyzeReel = async (url: string): Promise<AnalysisResult> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found in environment variables");
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Please analyze this Instagram Reel: ${url}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Error analyzing reel:", error);
    throw error;
  }
};
