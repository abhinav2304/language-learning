import { Box, Typography, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import type { SongLyrics } from '../../data/song-names/types';

interface LyricsGameSongSelectProps {
  songs: SongLyrics[];
  onSongSelect: (song: SongLyrics) => void;
}

export const LyricsGameSongSelect = ({ songs, onSongSelect }: LyricsGameSongSelectProps) => {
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
                onClick={() => onSongSelect(song)}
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
}; 