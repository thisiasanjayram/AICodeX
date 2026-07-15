export interface CodeConversions {
  python: string;
  java: string;
  cpp: string;
  javascript: string;
  html_css: string;
}

export interface GeneratedSolution {
  code: string;
  explanation: string;
  timeComplexity: string;
  spaceComplexity: string;
  complexityExplanation: string;
  buggyCode: string;
  bugExplanation: string;
  bugFix: string;
  optimizedCode: string;
  optimizationExplanation: string;
  unitTests: string;
  conversions: CodeConversions;
}

export interface CinematicScene {
  id: number;
  name: string;
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  description: string;
  cameraAction: string;
  audioCue: string;
  backgroundUrl: string;
  voiceoverText: string;
}

export interface MockPreset {
  id: string;
  title: string;
  description: string;
  prompt: string;
  language: string;
  solution: GeneratedSolution;
}
