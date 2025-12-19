export interface HookAnalysis {
  strength: 'Low' | 'Medium' | 'High';
  critique: string;
}

export interface CaptionAdvice {
  formula: string;
  examples: string[];
}

export interface AnalysisResult {
  reelOverview: string;
  reelScore: number;
  hookAnalysis: HookAnalysis;
  contentStrengths: string[];
  weakAreas: string[];
  audiencePsychology: string;
  algorithmOptimization: string;
  improvementTips: string[];
  captionSuggestions: CaptionAdvice;
  bonusCreativeIdeas: string[];
  finalVerdict: string;
}

export interface AnalyzeReelParams {
  url: string;
}
