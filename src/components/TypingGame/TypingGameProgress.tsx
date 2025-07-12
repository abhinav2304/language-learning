import { Box, Typography, LinearProgress } from '@mui/material';

interface TypingGameProgressProps {
  currentWordIndex: number;
  totalWords: number;
  round: number;
  mistakeCounts: { [idx: number]: number };
  currentPair: any;
}

export const TypingGameProgress = ({
  currentWordIndex,
  totalWords,
  round,
  mistakeCounts,
  currentPair
}: TypingGameProgressProps) => {
  const progress = totalWords > 0 ? ((currentWordIndex + 1) / totalWords) * 100 : 0;
  const totalMistakes = Object.values(mistakeCounts).reduce((sum, count) => sum + count, 0);

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2">
          Word {currentWordIndex + 1} of {totalWords}
        </Typography>
        <Typography variant="body2">
          Round {round}
        </Typography>
      </Box>
      
      <LinearProgress 
        variant="determinate" 
        value={progress} 
        sx={{ height: 8, borderRadius: 4 }}
      />
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
        <Typography variant="caption" color="text.secondary">
          Progress: {Math.round(progress)}%
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Total Mistakes: {totalMistakes}
        </Typography>
      </Box>
      
      {currentPair && (
        <Box sx={{ mt: 2, p: 2, bgcolor: 'background.paper', borderRadius: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Translate to German:
          </Typography>
          <Typography variant="h6" sx={{ mt: 1 }}>
            {currentPair.english}
          </Typography>
        </Box>
      )}
    </Box>
  );
}; 