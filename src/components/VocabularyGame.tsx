import { useState, useEffect } from 'react';
import { Box, Button, Typography, Card, CardContent, styled } from '@mui/material';
import { loadAllVocabularies, type SongVocabulary } from '../data/vocabulary-words';

const PAIRS_PER_PAGE = 5;

// Simple shuffle function
const shuffleArray = <T extends any[]>(array: T): T => {
  let currentIndex = array.length, randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex !== 0) {

    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
};

const StyledCard = styled(Card)<{ selected?: boolean; matched?: boolean }>(({ theme, selected, matched }) => ({
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  backgroundColor: matched 
    ? theme.palette.success.light 
    : selected 
      ? theme.palette.primary.light 
      : theme.palette.background.paper,
  // Keep a subtle border/shadow for selected/matched state
  boxShadow: matched 
    ? `0px 0px 0px 3px ${theme.palette.success.main}` 
    : selected 
      ? `0px 0px 0px 3px ${theme.palette.primary.main}` 
      : theme.shadows[1],
  '&:hover': {
    transform: 'scale(1.02)',
    boxShadow: theme.shadows[4],
  },
}));

const GermanText = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 'bold',
}));

const EnglishText = styled(Typography)(({ theme }) => ({
  color: theme.palette.secondary.main,
}));

export const VocabularyGame = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [cards, setCards] = useState<Array<{ id: number; pairId: number; text: string; type: 'german' | 'english' }>>([]);
  const [songIndex, setSongIndex] = useState(0);
  const [allVocabularies, setAllVocabularies] = useState<SongVocabulary[]>([]);

  useEffect(() => {
    setAllVocabularies(loadAllVocabularies());
  }, []);

  const vocabulary = allVocabularies[songIndex]?.vocabulary || [];
  const songTitle = allVocabularies[songIndex]?.title || '';

  useEffect(() => {
    if (gameStarted) {
      initializeCards();
    }
  }, [gameStarted, currentPage, songIndex, allVocabularies]);

  const initializeCards = () => {
    const start = currentPage * PAIRS_PER_PAGE;
    const end = start + PAIRS_PER_PAGE;
    const pairs = vocabulary.slice(start, end);
    let germanCards = pairs.map((pair, index) => ({
      id: index * 2,
      pairId: index,
      text: pair.german,
      type: 'german' as const,
    }));
    let englishCards = pairs.map((pair, index) => ({
      id: index * 2 + 1,
      pairId: index,
      text: pair.english,
      type: 'english' as const,
    }));
    germanCards = shuffleArray(germanCards);
    englishCards = shuffleArray(englishCards);
    const newCards: typeof cards = [];
    for (let i = 0; i < germanCards.length; i++) {
      newCards.push(germanCards[i]);
      newCards.push(englishCards[i]);
    }
    setCards(newCards);
    setSelectedCards([]);
    setMatchedPairs([]);
  };

  const handleCardClick = (cardId: number) => {
    if (selectedCards.length === 2 || matchedPairs.includes(cardId)) {
      return;
    }
    const newSelectedCards = [...selectedCards, cardId];
    setSelectedCards(newSelectedCards);
    if (newSelectedCards.length === 2) {
      const [firstCardId, secondCardId] = newSelectedCards;
      const firstCard = cards.find(card => card.id === firstCardId);
      const secondCard = cards.find(card => card.id === secondCardId);
      if (firstCard && secondCard && (firstCard.type !== secondCard.type) && (firstCard.pairId === secondCard.pairId)) {
        setMatchedPairs(prev => [...prev, firstCardId, secondCardId]);
        setTimeout(() => {
          setSelectedCards([]);
        }, 300);
      } else {
        setTimeout(() => {
          setSelectedCards([]);
        }, 200);
      }
    }
  };

  const handleStartGame = () => {
    setGameStarted(true);
    setCurrentPage(0);
  };

  const handleNextPage = () => {
    if ((currentPage + 1) * PAIRS_PER_PAGE < vocabulary.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (!gameStarted) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Word Match
        </Typography>
        <Box sx={{ mt: 2, mb: 2 }}>
          {allVocabularies.map((v, idx) => (
            <Button
              key={v.title}
              variant={songIndex === idx ? 'contained' : 'outlined'}
              onClick={() => setSongIndex(idx)}
              sx={{ m: 1 }}
            >
              {v.title}
            </Button>
          ))}
        </Box>
        <Button 
          variant="contained" 
          size="large" 
          onClick={handleStartGame}
          sx={{ mt: 2 }}
        >
          Start Word Match
        </Button>
      </Box>
    );
  }

  // Add this handler
  const handleBackToSongSelect = () => {
    setGameStarted(false);
    setCurrentPage(0);
    setSelectedCards([]);
    setMatchedPairs([]);
  };

  const totalPages = Math.ceil(vocabulary.length / PAIRS_PER_PAGE);

  return (
    <Box sx={{ maxWidth: 800, margin: '0 auto', p: 2 }}>
      {/* Back button at the top */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2 }}>
        <Button variant="text" onClick={handleBackToSongSelect}>
          ← Back to Song Selection
        </Button>
      </Box>
      <Typography variant="h5" sx={{ mb: 2, textAlign: 'center' }}>{songTitle}</Typography>
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <Button variant="outlined" onClick={handlePreviousPage} disabled={currentPage === 0} sx={{ mr: 2 }}>
          Previous Page
        </Button>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Page {currentPage + 1} of {totalPages}
        </Typography>
        <Button variant="outlined" onClick={handleNextPage} disabled={currentPage === totalPages - 1} sx={{ ml: 2 }}>
          Next Page
        </Button>
      </Box>
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 2,
        width: '100%',
      }}>
        {cards.map((card) => (
          <StyledCard
            key={card.id}
            selected={selectedCards.includes(card.id)}
            matched={matchedPairs.includes(card.id)}
            onClick={() => handleCardClick(card.id)}
          >
            <CardContent sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center',
              minHeight: '100px',
              textAlign: 'center'
            }}>
              {card.type === 'german' ? (
                <GermanText variant="h6">{card.text}</GermanText>
              ) : (
                <EnglishText variant="h6">{card.text}</EnglishText>
              )}
            </CardContent>
          </StyledCard>
        ))}
      </Box>
    </Box>
  );
}; 