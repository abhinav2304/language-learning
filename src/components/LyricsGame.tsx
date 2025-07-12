import { useState, useEffect } from 'react';
import { Box, Button, Typography, Card, CardContent, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { songs } from '../data/song-names';
import type { SongLyrics } from '../data/song-names/types';

interface LyricsPair {
  german: string;
  english: string;
}

function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

export const LyricsGame = () => {
  const [selectedSong, setSelectedSong] = useState<SongLyrics | null>(null);
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [cards, setCards] = useState<Array<{ id: number; pairId: number; text: string; type: 'german' | 'english' }>>([]);

  const PAIRS_PER_SET = 5;
  const sets = selectedSong ? chunkArray(selectedSong.pairs, PAIRS_PER_SET) : [];
  const currentSet = sets[currentSetIndex] || [];

  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const initializeCards = (pairs: LyricsPair[]) => {
    let germanCards = pairs.map((pair, idx) => ({
      id: idx * 2,
      pairId: idx,
      text: pair.german,
      type: 'german' as const,
    }));
    let englishCards = pairs.map((pair, idx) => ({
      id: idx * 2 + 1,
      pairId: idx,
      text: pair.english,
      type: 'english' as const,
    }));
    germanCards = shuffleArray(germanCards);
    englishCards = shuffleArray(englishCards);
    const newCards: typeof cards = [];
    for (let i = 0; i < pairs.length; i++) {
      newCards.push(germanCards[i]);
      newCards.push(englishCards[i]);
    }
    setCards(newCards);
    setSelectedCards([]);
    setMatchedPairs([]);
  };

  const handleSongSelect = (song: SongLyrics) => {
    setSelectedSong(song);
    setCurrentSetIndex(0);
    setGameStarted(true);
  };

  const handleCardClick = (cardId: number) => {
    if (selectedCards.length === 2 || matchedPairs.includes(cardId)) return;
    const newSelected = [...selectedCards, cardId];
    setSelectedCards(newSelected);
    if (newSelected.length === 2) {
      const [firstId, secondId] = newSelected;
      const first = cards.find(c => c.id === firstId);
      const second = cards.find(c => c.id === secondId);
      if (first && second && first.type !== second.type) {
        // Find if this German/English pair exists in the current set
        const germanText = first.type === 'german' ? first.text : second.text;
        const englishText = first.type === 'english' ? first.text : second.text;
        const isMatch = currentSet.some(
          pair => pair.german.trim().toLowerCase() === germanText.trim().toLowerCase() &&
                   pair.english.trim().toLowerCase() === englishText.trim().toLowerCase()
        );
        if (isMatch) {
          setMatchedPairs(prev => [...prev, firstId, secondId]);
          setTimeout(() => setSelectedCards([]), 400);
          return;
        }
      }
      setTimeout(() => setSelectedCards([]), 300);
    }
  };

  const handleNextSet = () => {
    if (currentSetIndex < sets.length - 1) {
      setCurrentSetIndex(currentSetIndex + 1);
    }
  };

  const handlePreviousSet = () => {
    if (currentSetIndex > 0) {
      setCurrentSetIndex(currentSetIndex - 1);
    }
  };

  const handleBackToSongSelect = () => {
    setSelectedSong(null);
    setGameStarted(false);
    setCurrentSetIndex(0);
    setSelectedCards([]);
    setMatchedPairs([]);
    setCards([]);
  };

  // Initialize cards when current set changes
  useEffect(() => {
    if (gameStarted && currentSet.length > 0) {
      initializeCards(currentSet);
    }
  }, [currentSetIndex, gameStarted]);

  if (!gameStarted) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="h4" gutterBottom>Select a Song</Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Choose a song to practice matching German lyrics with their English translations
        </Typography>
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
          <List>
            {songs.map((song) => (
              <ListItem key={song.id} disablePadding>
                <ListItemButton 
                  onClick={() => handleSongSelect(song)}
                  sx={{ 
                    border: 1, 
                    borderColor: 'divider', 
                    borderRadius: 1, 
                    mb: 1,
                    '&:hover': {
                      backgroundColor: 'primary.light',
                      color: 'white'
                    }
                  }}
                >
                  <ListItemText 
                    primary={song.title}
                    secondary={`${song.pairs.length} lines to match`}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, margin: '0 auto', p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Button 
          variant="outlined" 
          onClick={handlePreviousSet}
          disabled={currentSetIndex === 0}
        >
          Previous Set
        </Button>
        <Typography variant="h6">
          {selectedSong?.title} - Set {currentSetIndex + 1} of {sets.length} - Matched: {matchedPairs.length / 2} of {currentSet.length}
        </Typography>
        <Button 
          variant="outlined" 
          onClick={handleNextSet}
          disabled={currentSetIndex === sets.length - 1}
        >
          Next Set
        </Button>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
        <Button 
          variant="text" 
          onClick={handleBackToSongSelect}
          sx={{ mb: 2 }}
        >
          ← Back to Song Selection
        </Button>
      </Box>

      <Typography variant="h5" sx={{ mb: 2 }}>Match German lines to their English translations</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2, width: '100%' }}>
        {cards.map(card => (
          <Card
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            sx={{
              cursor: matchedPairs.includes(card.id) ? 'default' : 'pointer',
              backgroundColor: matchedPairs.includes(card.id)
                ? '#c8e6c9'
                : selectedCards.includes(card.id)
                ? '#bbdefb'
                : 'white',
              boxShadow: selectedCards.includes(card.id) ? 6 : 1,
              mb: 1,
            }}
          >
            <CardContent sx={{ minHeight: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography variant="body1">{card.text}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
      {matchedPairs.length === cards.length && (
        <Typography variant="h6" color="success.main" sx={{ mt: 3 }}>
          All pairs matched! 🎉
        </Typography>
      )}
    </Box>
  );
}; 