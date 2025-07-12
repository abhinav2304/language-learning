import { useState, useEffect } from 'react';
import { Box, Button, Typography, Chip } from '@mui/material';
import type { VocabularyPair } from '../../data/vocabulary-words';

interface WeakWordsManagerProps {
  selectedSongIndex: number;
  vocabulary: VocabularyPair[];
  missedWords: number[];
  setMissedWords: (words: number[]) => void;
  weakMode: boolean;
  setWeakMode: (mode: boolean) => void;
  availableWeakWords: number[];
  setAvailableWeakWords: (words: number[]) => void;
}

export const WeakWordsManager = ({
  selectedSongIndex,
  vocabulary,
  missedWords,
  setMissedWords,
  weakMode,
  setWeakMode,
  availableWeakWords,
  setAvailableWeakWords
}: WeakWordsManagerProps) => {
  const [showWeakWords, setShowWeakWords] = useState(false);

  // Load weak words from localStorage
  useEffect(() => {
    const key = `typinggame-weakwords-${selectedSongIndex}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      const weakWords = JSON.parse(saved);
      setMissedWords(weakWords);
      setAvailableWeakWords(weakWords);
    }
  }, [selectedSongIndex, setMissedWords, setAvailableWeakWords]);

  const handleToggleWeakMode = () => {
    setWeakMode(!weakMode);
  };

  const handleClearWeakWords = () => {
    setMissedWords([]);
    setAvailableWeakWords([]);
    const key = `typinggame-weakwords-${selectedSongIndex}`;
    localStorage.removeItem(key);
  };

  const weakWordsList = availableWeakWords.map(index => vocabulary[index]);

  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: 'flex', gap: 1, mb: 1, flexWrap: 'wrap' }}>
        <Button
          variant={weakMode ? 'contained' : 'outlined'}
          size="small"
          onClick={handleToggleWeakMode}
          disabled={availableWeakWords.length === 0}
        >
          Weak Words Only ({availableWeakWords.length})
        </Button>
        
        {availableWeakWords.length > 0 && (
          <Button
            variant="outlined"
            size="small"
            onClick={() => setShowWeakWords(!showWeakWords)}
          >
            {showWeakWords ? 'Hide' : 'Show'} Weak Words
          </Button>
        )}
        
        {availableWeakWords.length > 0 && (
          <Button
            variant="outlined"
            size="small"
            onClick={handleClearWeakWords}
            color="warning"
          >
            Clear Weak Words
          </Button>
        )}
      </Box>

      {showWeakWords && weakWordsList.length > 0 && (
        <Box sx={{ mt: 2, p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
          <Typography variant="subtitle2" gutterBottom>
            Weak Words ({weakWordsList.length}):
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {weakWordsList.map((pair, index) => (
              <Chip
                key={index}
                label={`${pair.german} → ${pair.english}`}
                size="small"
                variant="outlined"
                color="warning"
              />
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}; 