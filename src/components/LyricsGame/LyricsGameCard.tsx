import { Card, CardContent, Typography } from '@mui/material';

interface LyricsGameCardProps {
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

export const LyricsGameCard = ({ card, isSelected, isMatched, onClick }: LyricsGameCardProps) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        backgroundColor: isMatched 
          ? 'success.light' 
          : isSelected 
            ? 'primary.light' 
            : 'background.paper',
        boxShadow: isMatched 
          ? '0px 0px 0px 3px #2e7d32' 
          : isSelected 
            ? '0px 0px 0px 3px #1976d2' 
            : 1,
        '&:hover': {
          transform: 'scale(1.02)',
          boxShadow: 4,
        },
        minHeight: 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <CardContent sx={{ textAlign: 'center', py: 2, width: '100%' }}>
        <Typography 
          variant="body1" 
          sx={{ 
            color: card.type === 'german' ? 'primary.main' : 'secondary.main',
            fontWeight: card.type === 'german' ? 'bold' : 'normal'
          }}
        >
          {card.text}
        </Typography>
      </CardContent>
    </Card>
  );
}; 