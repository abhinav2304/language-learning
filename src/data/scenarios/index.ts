import * as restaurant from './restaurant';
import type { ScenarioData } from './types';

export const SCENARIOS: Record<string, ScenarioData> = {
  'At the restaurant': restaurant as unknown as ScenarioData,
}; 