import { useState, useRef, useEffect } from 'react';
import { Box, Button, Typography, TextField, Paper } from '@mui/material';
import { loadAllVocabularies, type VocabularyPair, type SongVocabulary } from '../data/vocabulary-words';

function normalize(str: string) {
  return str
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/ß/g, 'ss')
    .toLowerCase()
    .trim();
}

function levenshtein(a: string, b: string): number {
  const matrix = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = 1 + Math.min(
          matrix[i - 1][j],
          matrix[i][j - 1],
          matrix[i - 1][j - 1]
        );
      }
    }
  }
  return matrix[a.length][b.length];
}

export const TypingGame = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false); // Only used for correct answers now
  const [isCorrect, setIsCorrect] = useState(false);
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
  const [hasAttempted, setHasAttempted] = useState(false);
  const wrongAttemptRef = useRef(0);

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
  const currentPairs = repeatQueue.length > 0 ? repeatQueue.map(i => vocabulary[i]) : vocabulary;
  const currentPair = currentPairs[currentWordIndex];

  useEffect(() => {
    setShowAnswer(false);
    setIsCorrect(false);
    setHasAttempted(false);
    wrongAttemptRef.current = 0;
  }, [currentWordIndex, currentPairs]);

  const startBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gameStarted && startBoxRef.current) {
      startBoxRef.current.focus();
    }
  }, [gameStarted]);

  const handleStart = () => {
    setGameStarted(true);
    setCurrentWordIndex(0);
    setScore(0);
    setUserInput('');
    setShowResult(false);
    setMissedWords([]);
    setRepeatQueue([]);
    setRound(1);
    setShowSummary(false);
    setMistakeCounts({});
    setShowAnswer(false);
    setIsCorrect(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value);
  };

  const handleCheck = () => {
    setHasAttempted(true);
    const user = normalize(userInput);
    // Accept any of the possible answers split by '/' or ','
    const possibleAnswers = currentPair.german.split(/[\/,"]/).map((a: string) => normalize(a));
    const correct = possibleAnswers.some((answer: string) => user === answer || levenshtein(user, answer) <= 1);
    setIsCorrect(correct);
    if (correct) {
      setScore((s) => s + 1);
      setShowResult(true);
      setShowAnswer(false);
      wrongAttemptRef.current = 0;
    } else {
      setMissedWords((prev) => prev.includes(currentWordIndex) ? prev : [...prev, currentWordIndex]);
      setMistakeCounts((prev) => ({ ...prev, [repeatQueue.length > 0 ? repeatQueue[currentWordIndex] : currentWordIndex]: (prev[repeatQueue.length > 0 ? repeatQueue[currentWordIndex] : currentWordIndex] || 0) + 1 }));
      wrongAttemptRef.current++;
      setShowAnswer(wrongAttemptRef.current % 2 === 1);
      setShowResult(false);
    }
  };

  const handleNext = () => {
    setShowResult(false);
    setUserInput('');
    if (currentWordIndex < currentPairs.length - 1) {
      setCurrentWordIndex((i) => i + 1);
    } else {
      // End of current round
      if (missedWords.length > 0) {
        setRepeatQueue(missedWords);
        setMissedWords([]);
        setCurrentWordIndex(0);
        setRound((r) => r + 1);
      } else if (repeatQueue.length > 0) {
        setRepeatQueue([]);
        setCurrentWordIndex(0);
        setRound((r) => r + 1);
      } else {
        setShowSummary(true);
        setGameStarted(false);
      }
    }
  };

  const handleBackToSongSelect = () => {
    setGameStarted(false);
    setCurrentWordIndex(0);
    setScore(0);
    setUserInput('');
    setShowResult(false);
    setMissedWords([]);
    setRepeatQueue([]);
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
        <Button variant="contained" size="large" onClick={handleStart} sx={{ mt: 2 }}>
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
        <Button variant="contained" onClick={handleBackToSongSelect}>Back to Song Selection</Button>
      </Box>
    );
  }
  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 4, p: 2 }}>
      {/* Removed page navigation buttons */}
      <Typography variant="h6" sx={{ mb: 2 }}>Word Match Typing - Score: {score}</Typography>
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
        <Button 
          variant="text" 
          onClick={handleBackToSongSelect}
          sx={{ mb: 2 }}
        >
          ← Back to Song Selection
        </Button>
      </Box>
      <Typography variant="h5" sx={{ mb: 2, textAlign: 'center' }}>
        {allVocabularies[selectedSongIndex]?.title}
      </Typography>
      <Paper sx={{ p: 3, mt: 2, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          {currentPair.english}
        </Typography>
        <TextField
          label="Type the German translation"
          value={userInput}
          onChange={handleInputChange}
          fullWidth
          autoFocus
          sx={{ mb: 2 }}
          InputProps={{ readOnly: false }}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === 'NumpadEnter')) {
              if (isCorrect) {
                handleNext();
              } else {
                handleCheck();
              }
            }
          }}
        />
        {!isCorrect ? (
          <>
            <Button variant="contained" onClick={handleCheck} sx={{ mt: 1 }}>
              Check
            </Button>
            {hasAttempted && showResult === false && (
              <Typography variant="subtitle1" color="error.main" sx={{ mt: 1 }}>
                Incorrect. Try again!
              </Typography>
            )}
            {showAnswer && (
              <Typography variant="subtitle2" color="info.main" sx={{ mt: 1 }}>
                The correct answer is: {currentPair.german}
              </Typography>
            )}
          </>
        ) : (
          <Box>
            <Typography variant="subtitle1" color="success.main" sx={{ mb: 1 }}>
              Correct! The answer is: {currentPair.german}
            </Typography>
            <Button variant="outlined" onClick={handleNext} sx={{ mt: 1 }}>
              {currentWordIndex < currentPairs.length - 1 ? 'Next' : 'Finish Page'}
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}; 