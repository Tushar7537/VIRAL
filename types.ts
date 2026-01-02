
export interface ViralIdea {
  id: string;
  hook: string;
  angle: string;
  thread: string[];
  psychologyType: 'Curiosity' | 'Controversy' | 'Emotion' | 'Value';
  strategy: string;
  cta: string;
}

export type PsychologyVibe = 'Curiosity' | 'Controversy' | 'Emotion' | 'Value' | 'Mixed';

export interface GenerationParams {
  niche: string;
  audience: string;
  vibe: PsychologyVibe;
}
