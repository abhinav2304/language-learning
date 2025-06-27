import { useState, useEffect } from 'react';
import { Box, Button, Typography, Grid, Card, CardContent, styled } from '@mui/material';
import { vocabularySets } from '../data/vocabulary';
import type { VocabularyPair } from '../data/vocabulary';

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
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [cards, setCards] = useState<Array<{ id: number; pairId: number; text: string; type: 'german' | 'english' }>>([]);

  useEffect(() => {
    if (gameStarted) {
      initializeCards();
    }
  }, [gameStarted, currentSetIndex]);

  const initializeCards = () => {
    const currentSet = vocabularySets[currentSetIndex];
    
    // Create separate German and English card lists with unique IDs and a common pairId
    let germanCards = currentSet.pairs.map((pair, index) => ({
      id: index * 2, // Unique ID for this card
      pairId: index, // Common ID to link German and English pair
      text: pair.german,
      type: 'german' as const,
    }));

    let englishCards = currentSet.pairs.map((pair, index) => ({
      id: index * 2 + 1, // Unique ID for this card
      pairId: index, // Common ID to link German and English pair
      text: pair.english,
      type: 'english' as const,
    }));

    // Shuffle each list independently
    germanCards = shuffleArray(germanCards);
    englishCards = shuffleArray(englishCards);

    // Interleave them for a 2-column grid display (German | English | German | English ...)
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
    console.log(`Card clicked: ${cardId}`);
    console.log(`Currently selected cards: ${selectedCards}`);

    if (selectedCards.length === 2 || matchedPairs.includes(cardId)) {
      console.log("Ignored click: Already two selected or card matched.");
      return;
    }

    const newSelectedCards = [...selectedCards, cardId];
    setSelectedCards(newSelectedCards);
    console.log(`New selected cards: ${newSelectedCards}`);

    if (newSelectedCards.length === 2) {
      const [firstCardId, secondCardId] = newSelectedCards;
      const firstCard = cards.find(card => card.id === firstCardId);
      const secondCard = cards.find(card => card.id === secondCardId);

      console.log("Two cards selected:", { firstCard, secondCard });

      // Check if they are a valid German-English pair with matching pairId
      if (firstCard && secondCard && 
          (firstCard.type !== secondCard.type) && 
          (firstCard.pairId === secondCard.pairId)) {
        console.log("Match found!");
        setMatchedPairs(prev => [...prev, firstCardId, secondCardId]);
        setScore(prev => prev + 1);
        // Add a small delay to show the selected state before clearing
        setTimeout(() => {
          setSelectedCards([]);
          console.log("Selected cards cleared after match.");
        }, 300); 
      } else {
        console.log("No match.");
        setTimeout(() => {
          setSelectedCards([]);
          console.log("Selected cards cleared after no match.");
        }, 200); // Shorter delay for incorrect matches
      }
    }
  };

  const handleStartGame = () => {
    setGameStarted(true);
    setScore(0);
    setCurrentSetIndex(0);
  };

  const handleNextSet = () => {
    if (currentSetIndex < vocabularySets.length - 1) {
      setCurrentSetIndex(currentSetIndex + 1);
    }
  };

  const handlePreviousSet = () => {
    if (currentSetIndex > 0) {
      setCurrentSetIndex(currentSetIndex - 1);
    }
  };

  if (!gameStarted) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          German Vocabulary Matching Game
        </Typography>
        <Button 
          variant="contained" 
          size="large" 
          onClick={handleStartGame}
          sx={{ mt: 2 }}
        >
          Start Learning Words
        </Button>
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
          {vocabularySets[currentSetIndex].name} - Score: {score}
        </Typography>
        <Button 
          variant="outlined" 
          onClick={handleNextSet}
          disabled={currentSetIndex === vocabularySets.length - 1}
        >
          Next Set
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