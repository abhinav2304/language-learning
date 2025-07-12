import { useState } from 'react';
import { Box, Typography, List, ListItem, ListItemButton, ListItemText, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from '@mui/material';
import { songs } from '../data/song-names';

export const LyricsViewer = () => {
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);
  const song = songs.find(s => s.id === selectedSongId);

  if (!song) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="h4" gutterBottom>Select a Song to View Lyrics</Typography>
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
          <List>
            {songs.map((song) => (
              <ListItem key={song.id} disablePadding>
                <ListItemButton 
                  onClick={() => setSelectedSongId(song.id)}
                  sx={{ border: 1, borderColor: 'divider', borderRadius: 1, mb: 1 }}
                >
                  <ListItemText 
                    primary={song.title}
                    secondary={`${song.pairs.length} lines`}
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
    <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4, p: 2 }}>
      <Button variant="text" sx={{ mb: 2 }} onClick={() => setSelectedSongId(null)}>
        ← Back to Song Selection
      </Button>
      <Typography variant="h4" gutterBottom>{song.title}</Typography>
      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>German</b></TableCell>
              <TableCell><b>English</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {song.pairs.map((pair, idx) => (
              <TableRow key={idx}>
                <TableCell>{pair.german}</TableCell>
                <TableCell>{pair.english}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}; 