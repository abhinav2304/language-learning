# Development Guide - German Learning Games

This guide provides detailed information for developers working on the German Learning Games project.

## 🏗️ Architecture Overview

### Application Structure
```
App.tsx (Main Router)
├── Menu (Main Navigation)
├── VocabularyGame (Vocabulary Matching)
├── TypingGame (Typing Practice)
├── LyricsGame (Song Lyrics Matching)
├── LyricsViewer (Bilingual Display)
└── SongCollection (Song Information)
```

### Data Flow
```
Data Files (vocabulary.ts, songs.ts, song-themes.ts)
    ↓
Components (Game Modes)
    ↓
User Interface (Material-UI)
    ↓
User Interaction
```

## 📁 File Organization

### Components (`src/components/`)
Each component follows a consistent pattern:
- **Single Responsibility**: Each component handles one specific game mode
- **Props Interface**: TypeScript interfaces for all props
- **State Management**: Local state using React hooks
- **Error Handling**: Graceful error handling for user inputs
- **Responsive Design**: Mobile-friendly layouts

### Data Files (`src/data/`)
- **vocabulary.ts**: German-English word pairs
- **songs.ts**: Song lyrics with bilingual pairs
- **song-themes.ts**: Metadata, themes, and learning context

## 🎮 Game Mode Development

### Creating a New Game Mode

1. **Create Component File**
```typescript
// src/components/NewGame.tsx
import { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';

interface NewGameProps {
  onBack: () => void;
}

export const NewGame = ({ onBack }: NewGameProps) => {
  const [gameState, setGameState] = useState('playing');
  
  return (
    <Box sx={{ p: 4 }}>
      <Button onClick={onBack}>Back to Menu</Button>
      {/* Game content */}
    </Box>
  );
};
```

2. **Add to App.tsx**
```typescript
// Add import
import { NewGame } from './components/NewGame';

// Add to game state type
const [game, setGame] = useState<'menu' | 'new-game'>('menu');

// Add game mode condition
{game === 'new-game' && (
  <NewGame onBack={() => setGame('menu')} />
)}
```

3. **Add Navigation Button**
```typescript
<Button variant="contained" size="large" sx={{ m: 2 }} onClick={() => setGame('new-game')}>
  New Game
</Button>
```

### Game State Management Patterns

#### Simple State
```typescript
const [score, setScore] = useState(0);
const [currentRound, setCurrentRound] = useState(1);
```

#### Complex State
```typescript
interface GameState {
  score: number;
  currentRound: number;
  isPlaying: boolean;
  timeRemaining: number;
}

const [gameState, setGameState] = useState<GameState>({
  score: 0,
  currentRound: 1,
  isPlaying: false,
  timeRemaining: 60
});
```

## 📊 Data Management

### Adding New Vocabulary

1. **Update vocabulary.ts**
```typescript
export const vocabulary: VocabularyPair[] = [
  // ... existing pairs
  { german: "Neues Wort", english: "New Word" }
];
```

### Adding New Songs (Modular System)

Whenever you want to add a new song (with lyrics and translations):

1. **Create a new song file** in `src/data/songs/` (e.g., `das-ist-dein-leben.ts`).
   - Use the `SongLyrics` interface from `types.ts`.
   - Fill in all German lyrics and English translations. If a translation is missing, provide your best guess or leave a TODO comment.

2. **Update `src/data/songs/index.ts`**
   - Import the new song file at the top.
   - Add the new song to the exported `songs` array.

3. **Update `src/data/song-themes.ts`**
   - Add a metadata entry for the new song, including:
     - `id`, `title`, `artist`, `year`, `theme`, `difficulty`, `youtube` (if available), and any other relevant fields.
   - Use best guesses for metadata if not specified.

**Automated Assistant Workflow:**
- If you paste new lyrics (with or without translations) into the assistant, it will:
  1. Create the song file with lyrics and translations (filling in missing translations if needed).
  2. Add the import and array entry in `index.ts`.
  3. Add a metadata entry in `song-themes.ts` with suggested values.
- This process is followed by default, even in a new chat, unless you specify otherwise.

**Example:**
```
// src/data/songs/dein-song.ts
import type { SongLyrics } from "./types";
const deinSong: SongLyrics = {
  id: "dein-song",
  title: "Dein Song",
  pairs: [
    { german: "Deutsche Zeile", english: "English line" },
    // ...
  ]
};
export default deinSong;
```

```typescript
// src/data/songs/index.ts
import deinSong from "./dein-song";
// ...
export const songs = [
  // ...
  deinSong
];
```

```typescript
// src/data/song-themes.ts
{
  id: "dein-song",
  title: "Dein Song",
  artist: "Artist Name",
  year: 2024,
  theme: ["Theme1", "Theme2"],
  difficulty: 2,
  youtube: "https://youtube.com/..."
},
```

**If in doubt, follow this process or ask the assistant for help.**

## 🎨 UI/UX Development

### Material-UI Best Practices

#### Consistent Styling
```typescript
// Use sx prop for component-specific styles
<Box sx={{ 
  p: 2,           // padding
  m: 1,           // margin
  display: 'flex', // flexbox
  gap: 2          // gap between elements
}}>
```

#### Responsive Design
```typescript
// Responsive breakpoints
<Box sx={{
  width: { xs: '100%', sm: '50%', md: '33%' },
  fontSize: { xs: '1rem', sm: '1.2rem', md: '1.5rem' }
}}>
```

#### Theme Integration
```typescript
// Use theme colors
<Button sx={{ 
  bgcolor: 'primary.main',
  color: 'white',
  '&:hover': { bgcolor: 'primary.dark' }
}}>
```

### Component Patterns

#### Card Layout
```typescript
<Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
  <CardContent sx={{ flexGrow: 1 }}>
    <Typography variant="h6" gutterBottom>
      Title
    </Typography>
    {/* Content */}
  </CardContent>
</Card>
```

#### Button Groups
```typescript
<Box sx={{ textAlign: 'center' }}>
  <Button variant="contained" sx={{ m: 1 }}>Button 1</Button>
  <Button variant="contained" sx={{ m: 1 }}>Button 2</Button>
</Box>
```

## 🔧 TypeScript Guidelines

### Interface Definitions
```typescript
// Component props
interface GameProps {
  onBack: () => void;
  difficulty?: 'easy' | 'medium' | 'hard';
}

// Data structures
interface GameData {
  id: string;
  title: string;
  content: string[];
}
```

### Type Safety
```typescript
// Use proper typing for arrays
const items: string[] = ['item1', 'item2'];

// Use generics for reusable components
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}
```

## 🧪 Testing Guidelines

### Component Testing
```typescript
// Example test structure
describe('VocabularyGame', () => {
  it('should render game interface', () => {
    // Test implementation
  });

  it('should handle correct answers', () => {
    // Test game logic
  });
});
```

### Data Validation
```typescript
// Validate data structure
const validateSongData = (song: SongLyrics): boolean => {
  return song.id && song.title && song.pairs.length > 0;
};
```

## 🚀 Performance Optimization

### React Best Practices
```typescript
// Use React.memo for expensive components
const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{/* Component content */}</div>;
});

// Use useCallback for event handlers
const handleClick = useCallback(() => {
  // Handler logic
}, [dependencies]);
```

### Data Optimization
```typescript
// Lazy load data
const [data, setData] = useState<GameData[]>([]);

useEffect(() => {
  // Load data only when needed
  loadGameData().then(setData);
}, []);
```

## 🔍 Debugging

### Common Issues

1. **Import Errors**
   - Check file paths
   - Verify export/import syntax
   - Ensure TypeScript compilation

2. **State Management**
   - Use React DevTools
   - Check state updates
   - Verify prop passing

3. **Styling Issues**
   - Inspect Material-UI classes
   - Check theme configuration
   - Verify responsive breakpoints

### Debug Tools
- React DevTools
- TypeScript compiler
- Browser developer tools
- Material-UI theme inspector

## 📝 Code Review Checklist

### Before Submitting
- [ ] TypeScript compilation passes
- [ ] No console errors
- [ ] Responsive design tested
- [ ] Data validation implemented
- [ ] Error handling in place
- [ ] Code follows project patterns
- [ ] Documentation updated

### Review Points
- [ ] Component structure
- [ ] Type safety
- [ ] Performance considerations
- [ ] UI/UX consistency
- [ ] Data integrity
- [ ] Error handling

## 🔄 Deployment

### Build Process
```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

### Environment Configuration
```typescript
// Environment variables
const API_URL = import.meta.env.VITE_API_URL;
const DEBUG_MODE = import.meta.env.DEV;
```

## 📚 Resources

### Development Tools
- [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools)
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [Material-UI Theme Creator](https://bareynol.github.io/mui-theme-creator/)

### Learning Resources
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Material-UI Documentation](https://mui.com/)

---

**Last Updated:** December 2024
**Maintainer:** [Your Name] 