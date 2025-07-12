export interface ScenarioWordPair {
  en: string;
  de: string;
}

export interface ScenarioSentencePair {
  en: string;
  de: string;
}

export interface ScenarioStep {
  prompt: string;
  keywords: string[];
  model: string;
}

export interface ScenarioData {
  SCENARIO_WORDS: ScenarioWordPair[];
  SCENARIO_SENTENCES: ScenarioSentencePair[];
  SCENARIO_STEPS: ScenarioStep[];
} 