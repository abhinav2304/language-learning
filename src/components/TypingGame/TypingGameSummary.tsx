import { Box, Typography, Button, Paper } from '@mui/material';
import type { VocabularyPair } from '../../data/vocabulary-words';

interface TypingGameSummaryProps {
  showSummary: boolean;
  vocabulary: VocabularyPair[];
  mistakeCounts: { [idx: number]: number };
  onPlayAgain: () => void;
  onBackToSongSelect: () => void;
}

export const TypingGameSummary = ({
  showSummary,
  vocabulary,
  mistakeCounts,
  onPlayAgain,
  onBackToSongSelect
}: TypingGameSummaryProps) => {
  if (!showSummary) return null;

  const totalMistakes = Object.values(mistakeCounts).reduce((sum, count) => sum + count, 0);
  const wordsWithMistakes = Object.keys(mistakeCounts).length;
  const totalWords = vocabulary.length;

  return (
    <Box sx={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      right: 0, 
      bottom: 0, 
      bgcolor: 'rgba(0,0,0,0.5)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <Paper sx={{ p: 4, maxWidth: 500, width: '90%', textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Game Complete! 🎉
        </Typography>
        
        <Box sx={{ my: 3 }}>
          <Typography variant="h6" gutterBottom>
            Summary
          </Typography>
          <Typography variant="body1">
            Total Words: {totalWords}
          </Typography>
          <Typography variant="body1">
            Words with Mistakes: {wordsWithMistakes}
          </Typography>
          <Typography variant="body1">
            Total Mistakes: {totalMistakes}
          </Typography>
          <Typography variant="body1">
            Accuracy: {totalWords > 0 ? Math.round(((totalWords - wordsWithMistakes) / totalWords) * 100) : 0}%
          </Typography>
        </Box>

        {wordsWithMistakes > 0 && (
          <Box sx={{ mb: 3, textAlign: 'left' }}>
            <Typography variant="h6" gutterBottom>
              Words to Review:
            </Typography>
            {Object.entries(mistakeCounts).map(([index, count]) => {
              const pair = vocabulary[parseInt(index)];
              return (
                <Typography key={index} variant="body2" sx={{ mb: 1 }}>
                  • {pair.english} → {pair.german} (mistakes: {count})
                </Typography>
              );
            })}
          </Box>
        )}

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="contained" onClick={onPlayAgain}>
            Play Again
          </Button>
          <Button variant="outlined" onClick={onBackToSongSelect}>
            Back to Songs
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}; 