import { useState, useRef, useEffect } from 'react';
import { Box, Button, Typography, TextField, Paper } from '@mui/material';
import LinearProgress from '@mui/material/LinearProgress';
import { useMemo } from 'react';
import { loadAllVocabularies, type VocabularyPair, type SongVocabulary } from '../data/vocabulary-words';
import Fade from '@mui/material/Fade';
import { 
  normalize, 
  levenshtein, 
  titleToLyricsFile, 
  maskAnswerInContext, 
  getRandomMessage, 
  shuffleArray, 
  playSound, 
  getMuteSetting 
} from './TypingGame/TypingGameUtils';
import { correctAnim } from './TypingGame/TypingGameAnimations';
import { WeakWordsManager } from './TypingGame/WeakWordsManager';
import { TypingGameControls } from './TypingGame/TypingGameControls';
import { TypingGameProgress } from './TypingGame/TypingGameProgress';
import { TypingGameSummary } from './TypingGame/TypingGameSummary';

export const TypingGame = ({ onReturnToMainMenu }: { onReturnToMainMenu?: () => void }) => {
  // --- State for answer flow ---
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [hasAnswered, setHasAnswered] = useState(false); // true after Check pressed
  const [gameStarted, setGameStarted] = useState(false);
  const [vocabulary, setVocabulary] = useState<VocabularyPair[]>([]);
  const [selectedSongIndex, setSelectedSongIndex] = useState(0);
  const [allVocabularies, setAllVocabularies] = useState<SongVocabulary[]>([]);
  const [missedWords, setMissedWords] = useState<number[]>([]);
  const [repeatQueue, setRepeatQueue] = useState<number[]>([]);
  const [round, setRound] = useState(1);
  const [showSummary, setShowSummary] = useState(false);
  const [mistakeCounts, setMistakeCounts] = useState<{[idx: number]: number}>({});
  const [showAnswer, setShowAnswer] = useState(false);
  const [positiveMsg, setPositiveMsg] = useState('');
  const [germanLyrics, setGermanLyrics] = useState<string[]>([]);
  const [muted, setMuted] = useState(getMuteSetting());
  const wrongAttemptRef = useRef(0);
  const [weakMode, setWeakMode] = useState(false); // new: weak words only mode
  const [availableWeakWords, setAvailableWeakWords] = useState<number[]>([]); // indices of weak words for current song

  // --- Index logic ---
  const currentIndices = weakMode
    ? (repeatQueue.length > 0 ? repeatQueue : availableWeakWords)
    : (repeatQueue.length > 0 ? repeatQueue : vocabulary.map((_, i) => i));
  const currentPairs = currentIndices.map(i => vocabulary[i]);
  const currentPair = currentPairs[currentWordIndex];

  // --- Reset state on word change ---
  useEffect(() => {
    setIsCorrect(false);
    setHasAnswered(false);
    setShowAnswer(false);
    setPositiveMsg('');
    wrongAttemptRef.current = 0;
    setUserInput('');
  }, [currentWordIndex, round]);

  // --- Check answer ---
  const handleCheck = () => {
    if (hasAnswered && isCorrect) return; // Don't re-check if already correct
    setHasAnswered(true);
    const user = normalize(userInput);
    // Accept any of the possible answers split by /, or , and ignore empty variants
    const possibleAnswers = currentPair.german
      .split(/[\/,"]/)
      .map((a: string) => normalize(a))
      .filter(Boolean);
    const correct = possibleAnswers.some((answer: string) => user === answer || levenshtein(user, answer) <= 1);
    setIsCorrect(correct);
    if (correct) {
      setPositiveMsg(getRandomMessage());
      playSound('correct', muted);
      // If user saw the answer (cheated) or made any wrong attempts, mark as weak
      if (showAnswer || wrongAttemptRef.current > 0) {
        setMissedWords((prev) => {
          if (!prev.includes(currentIndices[currentWordIndex])) {
            const updated = [...prev, currentIndices[currentWordIndex]];
            // Save immediately
            const key = `typinggame-weakwords-${selectedSongIndex}`;
            localStorage.setItem(key, JSON.stringify(updated));
            return updated;
          }
          return prev;
        });
        setMistakeCounts((prev) => ({ ...prev, [currentIndices[currentWordIndex]]: (prev[currentIndices[currentWordIndex]] || 0) + 1 }));
      }
    } else {
      setMissedWords((prev) => {
        if (!prev.includes(currentIndices[currentWordIndex])) {
          const updated = [...prev, currentIndices[currentWordIndex]];
          // Save immediately
          const key = `typinggame-weakwords-${selectedSongIndex}`;
          localStorage.setItem(key, JSON.stringify(updated));
          return updated;
        }
        return prev;
      });
      setMistakeCounts((prev) => ({ ...prev, [currentIndices[currentWordIndex]]: (prev[currentIndices[currentWordIndex]] || 0) + 1 }));
      wrongAttemptRef.current++;
      setShowAnswer(wrongAttemptRef.current % 2 === 1);
      setPositiveMsg('');
      playSound('incorrect', muted);
    }
  };

  // --- Next word ---
  const handleNext = () => {
    if (!isCorrect) return; // Only allow next if correct
    if (currentWordIndex < currentPairs.length - 1) {
      setCurrentWordIndex(i => i + 1);
    } else {
      // End of round
      if (missedWords.length > 0) {
        setRepeatQueue(missedWords);
        setMissedWords([]);
        setCurrentWordIndex(0);
        setRound(r => r + 1);
      } else if (repeatQueue.length > 0) {
        // Only reset repeatQueue if all missed words are cleared
        setRepeatQueue([]);
        setCurrentWordIndex(0);
        setRound(r => r + 1);
      } else {
        setShowSummary(true);
        setGameStarted(false);
      }
    }
  };

  // --- Enter key logic ---
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === 'NumpadEnter') {
      if (!hasAnswered) {
        handleCheck();
      } else if (isCorrect) {
        handleNext();
      }
    }
  };

  useEffect(() => {
    const all = loadAllVocabularies();
    setAllVocabularies(all);
    setVocabulary(all[0]?.vocabulary || []);
  }, []);

  useEffect(() => {
    if (allVocabularies.length > 0) {
      setVocabulary(allVocabularies[selectedSongIndex]?.vocabulary || []);
    }
  }, [selectedSongIndex, allVocabularies]);

  // Remove paging logic
  // const start = currentPage * PAIRS_PER_PAGE;
  // const end = start + PAIRS_PER_PAGE;
  // const currentPairs = vocabulary.slice(start, end);
  // Add currentIndices to track the original vocabulary indices for currentPairs
  // const currentIndices = repeatQueue.length > 0 ? repeatQueue : vocabulary.map((_, i) => i);
  // const currentPairs = currentIndices.map(i => vocabulary[i]);
  // const currentPair = currentPairs[currentWordIndex];

  // Contextual sentence logic
  useEffect(() => {
    // Try to load the lyrics for the selected song
    async function loadLyrics() {
      try {
        const songTitle = allVocabularies[selectedSongIndex]?.title;
        if (!songTitle) return setGermanLyrics([]);
        const song = titleToLyricsFile(songTitle);
        // Try to import the lyrics file dynamically
        const mod = await import(`../data/lyrics-german/${song}.ts`);
        if (mod && Array.isArray(mod.lyrics)) {
          setGermanLyrics(mod.lyrics);
        } else if (mod && mod.default && Array.isArray(mod.default)) {
          setGermanLyrics(mod.default);
        } else if (mod && mod.default && typeof mod.default === 'object') {
          // If default export is an object, use the first array property
          const arr = Object.values(mod.default).find(v => Array.isArray(v));
          setGermanLyrics(arr || []);
        } else if (mod && typeof mod === 'object') {
          // If export is an object, use the first array property
          const arr = Object.values(mod).find(v => Array.isArray(v));
          setGermanLyrics(arr || []);
        } else {
          setGermanLyrics([]);
        }
      } catch {
        setGermanLyrics([]);
      }
    }
    loadLyrics();
  }, [selectedSongIndex, allVocabularies]);

  const contextSentence = useMemo(() => {
    if (!germanLyrics.length || !currentPair?.german) return '';
    // Try to find a lyric line that contains the word (case-insensitive, whole word)
    const word = currentPair.german.toLowerCase();
    const regex = new RegExp(`\\b${word}\\b`, 'i');
    return germanLyrics.find(line => regex.test(line));
  }, [germanLyrics, currentPair]);

  const startBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gameStarted && startBoxRef.current) {
      startBoxRef.current.focus();
    }
  }, [gameStarted]);

  // --- Load weak words from localStorage for the selected song ---
  useEffect(() => {
    const key = `typinggame-weakwords-${selectedSongIndex}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        const arr = JSON.parse(stored);
        if (Array.isArray(arr)) setAvailableWeakWords(arr);
        else setAvailableWeakWords([]);
      } catch {
        setAvailableWeakWords([]);
      }
    } else {
      setAvailableWeakWords([]);
    }
  }, [selectedSongIndex, allVocabularies]);

  // --- Save weak words to localStorage after each round ---
  useEffect(() => {
    if (!gameStarted && !showSummary) return;
    if (!allVocabularies[selectedSongIndex]) return;
    const key = `typinggame-weakwords-${selectedSongIndex}`;
    if (repeatQueue.length > 0) {
      localStorage.setItem(key, JSON.stringify(repeatQueue));
    } else if (missedWords.length > 0) {
      localStorage.setItem(key, JSON.stringify(missedWords));
    } else {
      localStorage.setItem(key, '[]');
    }
  }, [repeatQueue, missedWords, gameStarted, showSummary, selectedSongIndex, allVocabularies]);

  // --- Start game logic ---
  const handleStart = () => {
    setGameStarted(true);
    setCurrentWordIndex(0);
    setUserInput('');
    setMissedWords([]);
    setRepeatQueue([]); // always clear repeatQueue on new game
    setRound(1);
    setShowSummary(false);
    setMistakeCounts({});
    setShowAnswer(false);
    setIsCorrect(false);
    // Shuffle vocabulary for this game
    setVocabulary((prev) => shuffleArray(prev));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value);
  };

  const handleBackToSongSelect = () => {
    setGameStarted(false);
    setCurrentWordIndex(0);
    setUserInput('');
    setMissedWords([]);
    // Do not reset repeatQueue here; let it persist for weak word rounds
    setRound(1);
    setShowSummary(false);
    setMistakeCounts({});
    setShowAnswer(false);
    setIsCorrect(false);
  };

  // Remove page navigation buttons from the UI
  if (!gameStarted) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          German Vocabulary Typing Game
        </Typography>
        <Box sx={{ mt: 2, mb: 2 }}>
          {allVocabularies.map((v, idx) => (
            <Button
              key={v.title}
              variant={selectedSongIndex === idx ? 'contained' : 'outlined'}
              onClick={() => setSelectedSongIndex(idx)}
              sx={{ m: 1 }}
            >
              {v.title}
            </Button>
          ))}
        </Box>
        <Box sx={{ mb: 2 }}>
          <Button
            variant={weakMode ? 'contained' : 'outlined'}
            onClick={() => setWeakMode(true)}
            sx={{ mr: 1 }}
          >
            Weak Words Only
          </Button>
          <Button
            variant={!weakMode ? 'contained' : 'outlined'}
            onClick={() => setWeakMode(false)}
          >
            All Words
          </Button>
        </Box>
        {weakMode && availableWeakWords.length === 0 && (
          <Typography color="error" sx={{ mb: 2 }}>
            No weak words available for this song.
          </Typography>
        )}
        <Button
          variant="contained"
          size="large"
          onClick={handleStart}
          sx={{ mt: 2 }}
          disabled={weakMode && availableWeakWords.length === 0}
        >
          Start Typing
        </Button>
      </Box>
    );
  }
  if (showSummary) {
    // Sort hardest words
    const hardest = Object.entries(mistakeCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([idx, count]) => ({
        word: vocabulary[Number(idx)].german,
        english: vocabulary[Number(idx)].english,
        count
      }));
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="h4" gutterBottom>All Words Learned!</Typography>
        <Typography variant="h6" sx={{ mb: 2 }}>Rounds Taken: {round}</Typography>
        <Typography variant="h6" sx={{ mb: 2 }}>Hardest Words:</Typography>
        <Box sx={{ maxWidth: 400, mx: 'auto', mb: 2 }}>
          {hardest.length === 0 ? (
            <Typography>No mistakes made!</Typography>
          ) : (
            hardest.map((item, i) => (
              <Typography key={i}>{item.word} ({item.english}) — missed {item.count} time{item.count > 1 ? 's' : ''}</Typography>
            ))
          )}
        </Box>
        <Button variant="contained" onClick={handleBackToSongSelect} sx={{ mr: 2 }}>Back to Song Selection</Button>
        <Button variant="outlined" color="secondary" onClick={() => {
          if (onReturnToMainMenu) onReturnToMainMenu();
          else if (typeof window !== 'undefined') window.location.reload();
        }}>Return to Main Menu</Button>
      </Box>
    );
  }
  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 4, p: 2 }}>
      <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={handleBackToSongSelect}>
        Back to Song Selection
      </Button>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
        <Button size="small" onClick={() => setMuted((m) => {
          localStorage.setItem('typinggame-mute', (!m).toString());
          return !m;
        })} variant="outlined">
          {muted ? 'Unmute' : 'Mute'}
        </Button>
      </Box>
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{ mb: 0.5 }}>
          Round {round} &nbsp;|&nbsp; Word {currentWordIndex + 1} of {currentPairs.length}
        </Typography>
        <LinearProgress 
          variant="determinate" 
          value={((currentWordIndex + 1) / currentPairs.length) * 100} 
          sx={{ height: 10, borderRadius: 5 }}
        />
      </Box>
      <Paper sx={{ p: 3, mt: 2, textAlign: 'center', minHeight: 180 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          {currentPair.english}
        </Typography>
        {contextSentence && (
          <Fade in timeout={600}>
            <Typography variant="body2" sx={{ mt: 1, mb: 1, color: 'info.main', fontStyle: 'italic' }}>
              Kontext: <span dangerouslySetInnerHTML={{ __html: maskAnswerInContext(contextSentence, currentPair.german) }} />
            </Typography>
          </Fade>
        )}
        <TextField
          label="Type the German translation"
          value={userInput}
          onChange={handleInputChange}
          fullWidth
          autoFocus
          sx={{ mb: 2 }}
          InputProps={{ readOnly: hasAnswered && isCorrect }}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (hasAnswered && isCorrect) {
              if (e.key === 'Enter' || e.key === 'NumpadEnter') handleNext();
              return;
            }
            if (e.key === 'Enter' || e.key === 'NumpadEnter') {
              handleCheck();
              return;
            }
            handleKeyDown(e);
          }}
        />
        {!hasAnswered ? (
          <Button variant="contained" onClick={handleCheck} sx={{ mt: 1 }}>
            Check
          </Button>
        ) : isCorrect ? (
          <Box>
            {positiveMsg && (
              <Typography
                variant="h5"
                sx={{ mb: 1, animation: `${correctAnim} 0.7s` }}
                color="success.main"
              >
                {positiveMsg}
              </Typography>
            )}
            <Typography variant="subtitle1" color="success.main" sx={{ mb: 1 }}>
              Correct! The answer is: {currentPair.german}
            </Typography>
            <Button variant="outlined" onClick={handleNext} sx={{ mt: 1 }}>
              {currentWordIndex < currentPairs.length - 1 ? 'Next' : 'Finish Page'}
            </Button>
          </Box>
        ) : (
          <>
            <Typography variant="subtitle1" color="error.main" sx={{ mt: 1 }}>
              Incorrect. Try again!
            </Typography>
            {showAnswer && (
              <Typography variant="subtitle2" color="info.main" sx={{ mt: 1 }}>
                The correct answer is: {currentPair.german}
              </Typography>
            )}
            <Button variant="contained" onClick={handleCheck} sx={{ mt: 1 }}>
              Check Again
            </Button>
          </>
        )}
      </Paper>
    </Box>
  );
}; 