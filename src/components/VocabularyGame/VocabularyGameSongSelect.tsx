import { Box, Button, Typography } from '@mui/material';
import type { SongVocabulary } from '../../data/vocabulary-words';

interface VocabularyGameSongSelectProps {
  allVocabularies: SongVocabulary[];
  songIndex: number;
  setSongIndex: (index: number) => void;
  onStartGame: () => void;
}

export const VocabularyGameSongSelect = ({
  allVocabularies,
  songIndex,
  setSongIndex,
  onStartGame
}: VocabularyGameSongSelectProps) => {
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
        onClick={onStartGame}
        sx={{ mt: 2 }}
      >
        Start Word Match
      </Button>
    </Box>
  );
}; 