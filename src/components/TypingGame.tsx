import { useState, useRef, useEffect } from 'react';
import { Box, Button, Typography, TextField, Paper } from '@mui/material';
import { vocabularySets } from '../data/vocabulary';

export const TypingGame = () => {
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const startBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gameStarted && startBoxRef.current) {
      startBoxRef.current.focus();
    }
  }, [gameStarted]);

  const currentSet = vocabularySets[currentSetIndex];
  const currentPair = currentSet.pairs[currentWordIndex];

  const handleStart = () => {
    // If we are at the end of a set and not at the last set, advance to the next set
    if (!gameStarted && currentWordIndex === currentSet.pairs.length - 1 && currentSetIndex < vocabularySets.length - 1) {
      setCurrentSetIndex((i) => i + 1);
      setCurrentWordIndex(0);
      setScore(0);
      setUserInput('');
      setShowResult(false);
      setGameStarted(true);
    } else {
      setGameStarted(true);
      setCurrentWordIndex(0);
      setScore(0);
      setUserInput('');
      setShowResult(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value);
  };

  const handleCheck = () => {
    const correct = userInput.trim().toLowerCase() === currentPair.german.trim().toLowerCase();
    setIsCorrect(correct);
    setShowResult(true);
    if (correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    setShowResult(false);
    setUserInput('');
    if (currentWordIndex < currentSet.pairs.length - 1) {
      setCurrentWordIndex((i) => i + 1);
    } else {
      // End of set
      setGameStarted(false);
    }
  };

  const handlePrevSet = () => {
    if (currentSetIndex > 0) {
      setCurrentSetIndex((i) => i - 1);
      setCurrentWordIndex(0);
      setScore(0);
      setGameStarted(false);
    }
  };

  const handleNextSet = () => {
    if (currentSetIndex < vocabularySets.length - 1) {
      setCurrentSetIndex((i) => i + 1);
      setCurrentWordIndex(0);
      setScore(0);
      setGameStarted(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 4, p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Button onClick={handlePrevSet} disabled={currentSetIndex === 0}>Previous Set</Button>
        <Typography variant="h6">{currentSet.name} - Score: {score}</Typography>
        <Button onClick={handleNextSet} disabled={currentSetIndex === vocabularySets.length - 1}>Next Set</Button>
      </Box>
      {!gameStarted ? (
        <Box 
          sx={{ textAlign: 'center', mt: 4 }}
          tabIndex={0}
          ref={startBoxRef}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === 'NumpadEnter' || e.key === ' ') {
              handleStart();
            }
          }}
        >
          <Typography variant="h4" gutterBottom>
            German Vocabulary Typing Game
          </Typography>
          <Button variant="contained" size="large" onClick={handleStart} sx={{ mt: 2 }}>
            Start Typing
          </Button>
        </Box>
      ) : (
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
            InputProps={{ readOnly: showResult }}
            onKeyDown={(e) => {
              if (!showResult && (e.key === 'Enter' || e.key === 'NumpadEnter')) {
                handleCheck();
              } else if (showResult && (e.key === 'Enter' || e.key === 'NumpadEnter')) {
                handleNext();
              }
            }}
          />
          {!showResult ? (
            <Button variant="contained" onClick={handleCheck} sx={{ mt: 1 }}>
              Check
            </Button>
          ) : (
            <Box>
              <Typography variant="subtitle1" color={isCorrect ? 'success.main' : 'error.main'} sx={{ mb: 1 }}>
                {isCorrect ? 'Correct!' : `Incorrect. The answer is: ${currentPair.german}`}
              </Typography>
              <Button variant="outlined" onClick={handleNext} sx={{ mt: 1 }}>
                {currentWordIndex < currentSet.pairs.length - 1 ? 'Next' : 'Finish Set'}
              </Button>
            </Box>
          )}
        </Paper>
      )}
    </Box>
  );
}; 