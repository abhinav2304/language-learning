import { Card, CardContent, Typography, styled } from '@mui/material';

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

interface VocabularyGameCardProps {
  card: {
    id: number;
    pairId: number;
    text: string;
    type: 'german' | 'english';
  };
  isSelected: boolean;
  isMatched: boolean;
  onClick: () => void;
}

export const VocabularyGameCard = ({ card, isSelected, isMatched, onClick }: VocabularyGameCardProps) => {
  const TextComponent = card.type === 'german' ? GermanText : EnglishText;
  
  return (
    <StyledCard
      selected={isSelected}
      matched={isMatched}
      onClick={onClick}
    >
      <CardContent sx={{ textAlign: 'center', py: 2 }}>
        <TextComponent variant="h6">
          {card.text}
        </TextComponent>
      </CardContent>
    </StyledCard>
  );
}; 