# AI Mode: Scenario-Based Language Learning

## Overview
AI Mode is a scenario-based language learning feature that allows users to practice German in realistic situations. The mode is structured to provide a progressive learning experience:

1. **Single Words**: Practice key vocabulary for the scenario.
2. **Simple Sentences**: Practice translating or producing simple, useful sentences for the scenario.
3. **Full Sentences**: Respond to open-ended prompts with full German sentences, simulating real-life interactions.

## Structure
- **Scenarios**: Each scenario (e.g., "At the restaurant", "At the train station") has its own set of words, sentences, and full-sentence prompts.
- **Modes**: After selecting a scenario, the user chooses a mode:
  - **Single Words**: Translate English words to German (input-based, not multiple choice).
  - **Simple Sentences**: Translate English sentences to German (input-based).
  - **Full Sentences**: Respond to scenario prompts in German; feedback is given based on keyword presence and a model answer is shown.
- **Progression**: Each mode presents a shuffled set of items. The user can restart or switch modes at any time.

## Data Organization
- `SCENARIO_WORDS`: Maps scenario names to arrays of `{ en, de }` word pairs.
- `SCENARIO_SENTENCES`: Maps scenario names to arrays of `{ en, de }` sentence pairs.
- `SCENARIO_STEPS`: Maps scenario names to arrays of `{ prompt, keywords, model }` for full-sentence practice.
- All keys must match exactly with the scenario names in the scenario selection list.

## UI/UX
- Clear mode selection after scenario selection.
- Input-based practice for all modes (no multiple choice).
- Feedback for each attempt (correct/incorrect, show correct answer, tips).
- Shuffle order for variety.
- Restart and mode-switch options always available.
- Debug info and error messages for missing data or logic issues.

## Future Extensions
- Add more scenarios and expand data for each.
- Add audio (TTS) for words/sentences.
- Add AI-powered feedback for full sentences (grammar, style, etc.).
- Add user progress tracking and spaced repetition.
- Add support for user-generated scenarios.
- Add conversation simulation (multi-turn dialogue).

---
This file documents the current AI Mode design and implementation. Continue development in a new chat as needed. 