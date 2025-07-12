import { ThemeProvider, createTheme, CssBaseline, Box, Button, Typography } from '@mui/material';
import { VocabularyGame } from './components/VocabularyGame';
import { TypingGame } from './components/TypingGame';
import { useState, useEffect } from 'react';
import { LyricsGame } from './components/LyricsGame';
import { LyricsViewer } from './components/LyricsViewer';
import { SongThemes } from './components/SongThemes';
import { SCENARIOS } from './data/scenarios';
import type { ScenarioData } from './data/scenarios/types';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
});

const SCENARIOS_LIST = Object.keys(SCENARIOS);

// Local shuffle utility
function shuffle(arr: number[]) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const AI_MODES = ['Single Words', 'Simple Sentences', 'Full Sentences'] as const;
type AIModeType = typeof AI_MODES[number];

function AIScenarioMode({ onBack }: { onBack: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [aiMode, setAIMode] = useState<AIModeType | null>(null);
  // For all modes:
  const [step, setStep] = useState(0);
  // For word/sentence modes:
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showModel, setShowModel] = useState(false);
  // For word mode:
  const [wordOrder, setWordOrder] = useState<number[]>([]);
  // For sentence mode:
  const [sentOrder, setSentOrder] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Get scenario data (type-safe)
  const scenarioData: ScenarioData | undefined = selected && SCENARIOS_LIST.includes(selected)
    ? (SCENARIOS[selected] as unknown as ScenarioData)
    : undefined;

  useEffect(() => {
    setStep(0);
    setUserInput('');
    setFeedback(null);
    setShowModel(false);
    setError(null);
    try {
      if (scenarioData && aiMode === 'Single Words') {
        const arr = scenarioData.SCENARIO_WORDS;
        if (arr && arr.length > 0) setWordOrder(shuffle([...Array(arr.length).keys()]));
      }
      if (scenarioData && aiMode === 'Simple Sentences') {
        const arr = scenarioData.SCENARIO_SENTENCES;
        if (arr && arr.length > 0) setSentOrder(shuffle([...Array(arr.length).keys()]));
      }
    } catch (e) {
      setError('An error occurred while preparing the scenario.');
      console.error(e);
    }
  }, [selected, aiMode, scenarioData]);

  // Mode selection UI
  if (!selected) {
    return (
      <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center' }}>
        <h2>AI Scenario Mode</h2>
        <p>Choose a scenario to practice:</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          {SCENARIOS_LIST.map((sc) => (
            <button key={sc} style={{ padding: '0.5rem 1.2rem', fontSize: 16 }} onClick={() => setSelected(sc)}>{sc}</button>
          ))}
        </div>
        <button style={{ marginTop: 32 }} onClick={onBack}>Back</button>
      </div>
    );
  }
  if (error) {
    return <div style={{ color: 'red', textAlign: 'center', marginTop: 40 }}>{error}</div>;
  }
  // Debug log for scenario and data
  console.log('Selected scenario:', selected);
  console.log('AI mode:', aiMode);
  console.log('Words:', scenarioData?.SCENARIO_WORDS);
  console.log('Sentences:', scenarioData?.SCENARIO_SENTENCES);
  console.log('Steps:', scenarioData?.SCENARIO_STEPS);
  if (!aiMode) {
    return (
      <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center' }}>
        <h2>{selected}</h2>
        <p>Choose your mode:</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          {AI_MODES.map((m) => (
            <button key={m} style={{ padding: '0.5rem 1.2rem', fontSize: 16 }} onClick={() => setAIMode(m as AIModeType)}>{m}</button>
          ))}
        </div>
        <button style={{ marginTop: 32 }} onClick={() => setSelected(null)}>Back to scenarios</button>
      </div>
    );
  }
  // Single Words Mode
  if (aiMode === 'Single Words') {
    const words = scenarioData?.SCENARIO_WORDS || [];
    if (!words.length) {
      return (
        <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center', color: 'red' }}>
          <h2>{selected} - Single Words</h2>
          <p>No word data found for this scenario.</p>
          <button style={{ marginTop: 32 }} onClick={() => setAIMode(null)}>Change mode</button>
          <button style={{ marginTop: 12, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
        </div>
      );
    }
    if (step >= words.length) {
      return (
        <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center', color: 'green' }}>
          <h2>{selected} - Single Words</h2>
          <p>Scenario complete!</p>
          <button style={{ marginTop: 24 }} onClick={() => { setStep(0); setUserInput(''); setFeedback(null); setShowModel(false); }}>Restart scenario</button>
          <button style={{ marginTop: 24, marginLeft: 16 }} onClick={() => setAIMode(null)}>Change mode</button>
          <button style={{ marginTop: 24, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
        </div>
      );
    }
    const idx = wordOrder[step];
    if (typeof idx !== 'number' || !words[idx]) {
      return (
        <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center', color: 'red' }}>
          <h2>{selected} - Single Words</h2>
          <p>Error: Could not find word for step {step} (idx={String(idx)}).</p>
          <div style={{ fontSize: 13, color: '#b71c1c' }}>wordOrder: [{wordOrder.join(', ')}], words.length: {words.length}</div>
          <button style={{ marginTop: 32 }} onClick={() => setAIMode(null)}>Change mode</button>
          <button style={{ marginTop: 12, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
        </div>
      );
    }
    const word = words[idx];
    function checkWord() {
      if (userInput.trim().toLowerCase() === word.de.toLowerCase()) {
        setFeedback('✅ Correct!');
      } else {
        setFeedback(`❌ The correct answer is: ${word.de}`);
      }
      setShowModel(true);
    }
    function nextWord() {
      setStep(s => s + 1); setUserInput(''); setFeedback(null); setShowModel(false);
    }
    return (
      <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center' }}>
        <h2>{selected} - Single Words</h2>
        <div style={{ margin: '1.5rem 0', fontSize: 18, fontWeight: 500 }}>Translate: <span style={{ color: '#1976d2' }}>{word.en}</span></div>
        <input
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
          style={{ width: '60%', fontSize: 18, padding: 8, marginBottom: 12, textAlign: 'center' }}
          placeholder="German word..."
          disabled={step >= words.length}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === 'NumpadEnter') {
              if (!showModel) {
                checkWord();
              } else {
                nextWord();
              }
            }
          }}
        />
        <div>
          {!showModel ? (
            <button onClick={checkWord} style={{ fontSize: 16, padding: '0.4rem 1.2rem' }}>Check</button>
          ) : (
            <>
              {feedback && <div style={{ margin: '0.7rem 0', color: feedback.startsWith('✅') ? 'green' : 'red', fontWeight: 500 }}>{feedback}</div>}
              <button onClick={nextWord} style={{ fontSize: 16, padding: '0.4rem 1.2rem', marginTop: 8 }}>Next</button>
            </>
          )}
        </div>
        <button style={{ marginTop: 32 }} onClick={() => setAIMode(null)}>Change mode</button>
        <button style={{ marginTop: 12, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
      </div>
    );
  }
  // Simple Sentences Mode
  if (aiMode === 'Simple Sentences') {
    const sents = scenarioData?.SCENARIO_SENTENCES || [];
    if (!sents.length) {
      return (
        <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center', color: 'red' }}>
          <h2>{selected} - Simple Sentences</h2>
          <p>No sentence data found for this scenario.</p>
          <button style={{ marginTop: 32 }} onClick={() => setAIMode(null)}>Change mode</button>
          <button style={{ marginTop: 12, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
        </div>
      );
    }
    if (step >= sents.length) {
      return (
        <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center', color: 'green' }}>
          <h2>{selected} - Simple Sentences</h2>
          <p>Scenario complete!</p>
          <button style={{ marginTop: 24 }} onClick={() => { setStep(0); setUserInput(''); setFeedback(null); setShowModel(false); }}>Restart scenario</button>
          <button style={{ marginTop: 24, marginLeft: 16 }} onClick={() => setAIMode(null)}>Change mode</button>
          <button style={{ marginTop: 24, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
        </div>
      );
    }
    const idx = sentOrder[step];
    if (typeof idx !== 'number' || !sents[idx]) {
      return (
        <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center', color: 'red' }}>
          <h2>{selected} - Simple Sentences</h2>
          <p>Error: Could not find sentence for step {step} (idx={String(idx)}).</p>
          <div style={{ fontSize: 13, color: '#b71c1c' }}>sentOrder: [{sentOrder.join(', ')}], sents.length: {sents.length}</div>
          <button style={{ marginTop: 32 }} onClick={() => setAIMode(null)}>Change mode</button>
          <button style={{ marginTop: 12, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
        </div>
      );
    }
    const sent = sents[idx];
    function checkSent() {
      if (userInput.trim().toLowerCase() === sent.de.toLowerCase()) {
        setFeedback('✅ Correct!');
      } else {
        setFeedback(`❌ The correct answer is: ${sent.de}`);
      }
      setShowModel(true);
    }
    function nextSent() {
      setStep(s => s + 1); setUserInput(''); setFeedback(null); setShowModel(false);
    }
    return (
      <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center' }}>
        <h2>{selected} - Simple Sentences</h2>
        <div style={{ margin: '1.5rem 0', fontSize: 18, fontWeight: 500 }}>Translate: <span style={{ color: '#1976d2' }}>{sent.en}</span></div>
        <input
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
          style={{ width: '90%', fontSize: 18, padding: 8, marginBottom: 12, textAlign: 'center' }}
          placeholder="German sentence..."
          disabled={step >= sents.length}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === 'NumpadEnter') {
              if (!showModel) {
                checkSent();
              } else {
                nextSent();
              }
            }
          }}
        />
        <div>
          {!showModel ? (
            <button onClick={checkSent} style={{ fontSize: 16, padding: '0.4rem 1.2rem' }}>Check</button>
          ) : (
            <>
              {feedback && <div style={{ margin: '0.7rem 0', color: feedback.startsWith('✅') ? 'green' : 'red', fontWeight: 500 }}>{feedback}</div>}
              <button onClick={nextSent} style={{ fontSize: 16, padding: '0.4rem 1.2rem', marginTop: 8 }}>Next</button>
            </>
          )}
        </div>
        <button style={{ marginTop: 32 }} onClick={() => setAIMode(null)}>Change mode</button>
        <button style={{ marginTop: 12, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
      </div>
    );
  }
  // Full Sentences Mode
  const scenarioSteps = scenarioData?.SCENARIO_STEPS;
  if (!scenarioSteps || !scenarioSteps.length) {
    return (
      <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center', color: 'red' }}>
        <h2>{selected} - Full Sentences</h2>
        <p>No scenario steps found for this scenario.</p>
        <div style={{ fontSize: 13, color: '#b71c1c' }}>Debug: Scenario key = "{selected}"</div>
        <button style={{ marginTop: 32 }} onClick={() => setAIMode(null)}>Change mode</button>
        <button style={{ marginTop: 12, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
      </div>
    );
  }
  if (step >= scenarioSteps.length) {
    return (
      <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center' }}>
        <h2>{selected} - Full Sentences</h2>
        <p>Scenario complete!</p>
        <button style={{ marginTop: 24 }} onClick={() => { setStep(0); setUserInput(''); setFeedback(null); setShowModel(false); }}>Restart scenario</button>
        <button style={{ marginTop: 24, marginLeft: 16 }} onClick={() => setAIMode(null)}>Change mode</button>
        <button style={{ marginTop: 24, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
      </div>
    );
  }
  const current = scenarioSteps[step];
  function handleCheck() {
    const input = userInput.toLowerCase();
    const missing = current.keywords.filter(kw => !input.includes(kw));
    if (missing.length === 0) {
      setFeedback('✅ Good! You included all key ideas.');
    } else {
      setFeedback('Some key ideas are missing: ' + missing.map(m => `"${m}"`).join(', '));
    }
    setShowModel(true);
  }
  function handleNext() {
    setStep(s => s + 1);
    setUserInput('');
    setFeedback(null);
    setShowModel(false);
  }
  return (
    <div style={{ maxWidth: 500, margin: '2rem auto', textAlign: 'center' }}>
      <h2>{selected} - Full Sentences</h2>
      <div style={{ margin: '1.5rem 0', fontSize: 18, fontWeight: 500 }}>{current.prompt}</div>
      <textarea
        value={userInput}
        onChange={e => setUserInput(e.target.value)}
        rows={2}
        style={{ width: '100%', fontSize: 18, padding: 8, marginBottom: 12 }}
        placeholder="Type your response in German..."
        disabled={step >= scenarioSteps.length}
        onKeyDown={e => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!showModel) {
              handleCheck();
            } else {
              handleNext();
            }
          }
        }}
      />
      <div>
        {!showModel ? (
          <button onClick={handleCheck} style={{ fontSize: 16, padding: '0.4rem 1.2rem' }}>Check</button>
        ) : (
          <>
            {feedback && <div style={{ margin: '0.7rem 0', color: feedback.startsWith('✅') ? 'green' : 'orange', fontWeight: 500 }}>{feedback}</div>}
            <div style={{ margin: '0.5rem 0', fontStyle: 'italic', color: '#1976d2' }}>Model answer: {current.model}</div>
            <button onClick={handleNext} style={{ fontSize: 16, padding: '0.4rem 1.2rem', marginTop: 8 }}>Next</button>
          </>
        )}
      </div>
      <button style={{ marginTop: 32 }} onClick={() => setAIMode(null)}>Change mode</button>
      <button style={{ marginTop: 12, marginLeft: 16 }} onClick={() => setSelected(null)}>Back to scenarios</button>
    </div>
  );
}

function App() {
  const [game, setGame] = useState<'menu' | 'vocab' | 'typing' | 'lyrics' | 'lyrics-viewer' | 'song-themes' | 'ai'>('menu');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {game === 'menu' && (
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          {/* <Typography variant="h3" gutterBottom>
            German Learning Games
          </Typography> */}
          <Typography variant="h6" sx={{ mb: 4, color: 'text.secondary' }}>
            Choose a learning mode to get started
          </Typography>
          
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('vocab')}>
            Word Match
          </Button>
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('typing')}>
            Typing Game
          </Button>
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('lyrics')}>
            Lyrics Matching Game
          </Button>
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('lyrics-viewer')}>
            Lyrics Viewer
          </Button>
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('song-themes')}>
            Song Themes
          </Button>
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('ai')}>
            AI
          </Button>
        </Box>
      )}
      {game === 'vocab' && (
        <>
          <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={() => setGame('menu')}>
            Back to Menu
          </Button>
          <VocabularyGame />
        </>
      )}
      {game === 'typing' && (
        <>
          <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={() => setGame('menu')}>
            Back to Menu
          </Button>
          <TypingGame onReturnToMainMenu={() => setGame('menu')} />
        </>
      )}
      {game === 'lyrics' && (
        <>
          <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={() => setGame('menu')}>
            Back to Menu
          </Button>
          <LyricsGame />
        </>
      )}
      {game === 'lyrics-viewer' && (
        <>
          <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={() => setGame('menu')}>
            Back to Menu
          </Button>
          <LyricsViewer />
        </>
      )}
      {game === 'song-themes' && (
        <SongThemes onBack={() => setGame('menu')} />
      )}
      {game === 'ai' && <AIScenarioMode onBack={() => setGame('menu')} />}
    </ThemeProvider>
  );
}

export default App;
