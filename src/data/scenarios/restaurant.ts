// Scenario: At the restaurant

export const SCENARIO_WORDS = [
  { en: 'menu', de: 'Speisekarte' },
  { en: 'waiter', de: 'Kellner' },
  { en: 'bill', de: 'Rechnung' },
  { en: 'table', de: 'Tisch' },
  { en: 'water', de: 'Wasser' },
];

export const SCENARIO_SENTENCES = [
  { en: 'Can I have the menu, please?', de: 'Kann ich bitte die Speisekarte haben?' },
  { en: 'I would like to order.', de: 'Ich möchte bestellen.' },
  { en: 'Could we have the bill?', de: 'Könnten wir die Rechnung haben?' },
  { en: 'A table for two, please.', de: 'Ein Tisch für zwei, bitte.' },
  { en: 'I would like some water.', de: 'Ich hätte gern etwas Wasser.' },
];

export const SCENARIO_STEPS = [
  {
    prompt: 'You want to ask for the menu. What do you say?',
    keywords: ['Speisekarte'],
    model: 'Könnte ich bitte die Speisekarte haben?'
  },
  {
    prompt: 'You want to order food. What do you say to the waiter?',
    keywords: ['bestellen'],
    model: 'Ich möchte bitte bestellen.'
  },
  {
    prompt: 'You want to ask for the bill.',
    keywords: ['Rechnung'],
    model: 'Könnten wir bitte die Rechnung haben?'
  },
  {
    prompt: 'You want to ask for a table for two.',
    keywords: ['Tisch', 'zwei'],
    model: 'Ein Tisch für zwei, bitte.'
  },
  {
    prompt: 'You want to ask for water.',
    keywords: ['Wasser'],
    model: 'Ich hätte gern etwas Wasser.'
  },
]; 