import { useState, useRef, useEffect } from 'react';
import { Box, Button, Typography, TextField, Paper } from '@mui/material';
import { loadAllVocabularies } from '../data/vocabulary';
import type { VocabularyPair } from '../data/vocabulary';

export const TypingGame = () => {
  const PAIRS_PER_PAGE = 5;
  const [currentPage, setCurrentPage] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [vocabulary, setVocabulary] = useState<VocabularyPair[]>([]);

  useEffect(() => {
    // Flatten all vocabularies for now
    const all = loadAllVocabularies().flatMap(v => v.vocabulary);
    setVocabulary(all);
  }, []);

  const startBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gameStarted && startBoxRef.current) {
      startBoxRef.current.focus();
    }
  }, [gameStarted]);

  const start = currentPage * PAIRS_PER_PAGE;
  const end = start + PAIRS_PER_PAGE;
  const currentPairs = vocabulary.slice(start, end);
  const currentPair = currentPairs[currentWordIndex];

  const handleStart = () => {
    setGameStarted(true);
    setCurrentWordIndex(0);
    setScore(0);
    setUserInput('');
    setShowResult(false);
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
    if (currentWordIndex < currentPairs.length - 1) {
      setCurrentWordIndex((i) => i + 1);
    } else {
      setGameStarted(false);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage((i) => i - 1);
      setCurrentWordIndex(0);
      setScore(0);
      setGameStarted(false);
    }
  };

  const handleNextPage = () => {
    if ((currentPage + 1) * PAIRS_PER_PAGE < vocabulary.length) {
      setCurrentPage((i) => i + 1);
      setCurrentWordIndex(0);
      setScore(0);
      setGameStarted(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 4, p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Button onClick={handlePrevPage} disabled={currentPage === 0}>Previous Page</Button>
        <Typography variant="h6">Word Match Typing - Score: {score}</Typography>
        <Button onClick={handleNextPage} disabled={(currentPage + 1) * PAIRS_PER_PAGE >= vocabulary.length}>Next Page</Button>
      </Box>
      {!gameStarted ? (
        <Box 
          sx={{ textAlign: 'center', mt: 4 }}
          tabIndex={0}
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
                {currentWordIndex < currentPairs.length - 1 ? 'Next' : 'Finish Page'}
              </Button>
            </Box>
          )}
        </Paper>
      )}
    </Box>
  );
}; 