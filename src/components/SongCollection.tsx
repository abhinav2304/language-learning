import { Box, Typography, Card, CardContent, Chip, Button } from '@mui/material';
import { songThemes } from '../data/song-themes';

interface SongCollectionProps {
  onBack: () => void;
}

export const SongCollection = ({ onBack }: SongCollectionProps) => {
  return (
    <Box sx={{ p: 4 }}>
      <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={onBack}>
        Back to Menu
      </Button>
      
      <Typography variant="h3" gutterBottom sx={{ textAlign: 'center', mb: 4 }}>
        Song Collection
      </Typography>
      
      <Typography variant="h5" sx={{ textAlign: 'center', mb: 2, color: 'text.secondary' }}>
        {songThemes.length} German Songs for Language Learning
      </Typography>
      
      <Typography variant="body1" sx={{ textAlign: 'center', mb: 4, color: 'text.secondary' }}>
        Explore German songs with themes, vocabulary, and cultural context
      </Typography>
      
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
        gap: 3 
      }}>
        {songThemes.map((song) => (
          <Card key={song.id} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" gutterBottom>
                {song.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {song.artist} • {song.year}
              </Typography>
              
              <Typography variant="subtitle2" sx={{ mt: 2, mb: 1, fontWeight: 'bold' }}>
                Themes:
              </Typography>
              <Box sx={{ mb: 2 }}>
                {song.themes.map((theme) => (
                  <Chip 
                    key={theme} 
                    label={theme} 
                    size="small" 
                    sx={{ mr: 0.5, mb: 0.5 }}
                    variant="outlined"
                  />
                ))}
              </Box>

              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
                Key Vocabulary:
              </Typography>
              <Box sx={{ mb: 2 }}>
                {song.vocabulary.map((word) => (
                  <Chip 
                    key={word} 
                    label={word} 
                    size="small" 
                    sx={{ mr: 0.5, mb: 0.5 }}
                    color="primary"
                  />
                ))}
              </Box>

              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
                Learning Benefits:
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {song.learningBenefits.slice(0, 2).join(', ')}
                {song.learningBenefits.length > 2 && '...'}
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                {song.culturalContext}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}; 