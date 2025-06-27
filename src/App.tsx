import { ThemeProvider, createTheme, CssBaseline, Box, Button, Typography } from '@mui/material';
import { VocabularyGame } from './components/VocabularyGame';
import { TypingGame } from './components/TypingGame';
import { useState } from 'react';
import { LyricsGame } from './components/LyricsGame';
import { LyricsViewer } from './components/LyricsViewer';
import { SongCollection } from './components/SongCollection';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
});

function App() {
  const [game, setGame] = useState<'menu' | 'vocab' | 'typing' | 'lyrics' | 'lyrics-viewer' | 'song-collection'>('menu');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {game === 'menu' && (
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Typography variant="h3" gutterBottom>
            German Learning Games
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, color: 'text.secondary' }}>
            Choose a learning mode to get started
          </Typography>
          
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('vocab')}>
            Vocabulary Matching Game
          </Button>
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('typing')}>
            Typing Game
          </Button>
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('lyrics')}>
            Lyrics Matching Game
          </Button>
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('lyrics-viewer')}>
            Lyrics Viewer
          </Button>
          <Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('song-collection')}>
            Song Collection
          </Button>
        </Box>
      )}
      {game === 'vocab' && (
        <>
          <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={() => setGame('menu')}>
            Back to Menu
          </Button>
          <VocabularyGame />
        </>
      )}
      {game === 'typing' && (
        <>
          <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={() => setGame('menu')}>
            Back to Menu
          </Button>
          <TypingGame />
        </>
      )}
      {game === 'lyrics' && (
        <>
          <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={() => setGame('menu')}>
            Back to Menu
          </Button>
          <LyricsGame />
        </>
      )}
      {game === 'lyrics-viewer' && (
        <>
          <Button sx={{ position: 'absolute', top: 16, left: 16 }} onClick={() => setGame('menu')}>
            Back to Menu
          </Button>
          <LyricsViewer />
        </>
      )}
      {game === 'song-collection' && (
        <SongCollection onBack={() => setGame('menu')} />
      )}
    </ThemeProvider>
  );
}

export default App;
