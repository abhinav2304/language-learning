Language Learning

A comprehensive React + TypeScript application for learning German through interactive games and song-based learning.

## 🎯 Project Overview

This application provides multiple interactive modes for learning German vocabulary, grammar, and cultural context through games and popular German songs.

## 🏗️ Project Structure

```
Card/
├── public/                          # Static assets
│   └── vite.svg
├── src/
│   ├── components/                  # React components
│   │   ├── VocabularyGame.tsx      # Vocabulary matching game
│   │   ├── TypingGame.tsx          # Typing practice game
│   │   ├── LyricsGame.tsx          # Lyrics matching with pre-loaded songs
│   │   ├── LyricsViewer.tsx        # Bilingual lyrics display
│   │   └── SongCollection.tsx      # Song themes and information display
│   ├── data/                       # Data files
│   │   ├── vocabulary.ts           # German vocabulary pairs
│   │   ├── songs.ts                # Song lyrics data
│   │   └── song-themes.ts          # Song metadata and themes
│   ├── assets/                     # Static assets
│   │   └── react.svg
│   ├── App.tsx                     # Main application component
│   ├── App.css                     # Application styles
│   ├── index.css                   # Global styles
│   ├── main.tsx                    # Application entry point
│   └── vite-env.d.ts              # Vite type definitions
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite build configuration
└── README.md                       # This documentation
```

## 🎮 Game Modes

### 1. Vocabulary Matching Game
- **Component:** `VocabularyGame.tsx`
- **Data Source:** `src/data/vocabulary.ts`
- **Features:**
  - Match German words with English translations
  - Randomized word pairs
  - Score tracking
  - Multiple rounds

### 2. Typing Game
- **Component:** `TypingGame.tsx`
- **Data Source:** `src/data/vocabulary.ts`
- **Features:**
  - Type German words based on English prompts
  - Real-time feedback
  - Accuracy tracking
  - Speed measurement

### 3. Lyrics Matching Game
- **Component:** `LyricsGame.tsx`
- **Data Source:** `src/data/songs.ts`
- **Features:**
  - Match German lyrics with English translations
  - Pre-loaded song selection
  - Line-by-line matching
  - Song-specific practice

### 5. Lyrics Viewer
- **Component:** `LyricsViewer.tsx`
- **Data Source:** `src/data/songs.ts`
- **Features:**
  - Bilingual lyrics display
  - Song selection dropdown
  - Line-by-line reading
  - Cultural context

### 6. Song Collection
- **Component:** `SongCollection.tsx`
- **Data Source:** `src/data/song-themes.ts`
- **Features:**
  - Browse all available songs
  - View themes and vocabulary
  - Cultural context information
  - Learning benefits overview

## 📊 Data Organization

### Vocabulary Data (`src/data/vocabulary.ts`)
```typescript
export interface VocabularyPair {
  german: string;
  english: string;
}

export const vocabulary: VocabularyPair[] = [
  { german: "Haus", english: "House" },
  // ... more pairs
];
```

### Song Lyrics Data (`src/data/songs.ts`)
```typescript
export interface SongLyrics {
  id: string;
  title: string;
  pairs: Array<{
    german: string;
    english: string;
  }>;
}

export const songs: SongLyrics[] = [
  {
    id: "song-id",
    title: "Song Title",
    pairs: [
      { german: "German line", english: "English line" },
      // ... more pairs
    ]
  }
];
```

### Song Themes Data (`src/data/song-themes.ts`)
```typescript
export interface SongTheme {
  id: string;
  title: string;
  artist: string;
  year: string;
  themes: string[];
  vocabulary: string[];
  culturalContext: string;
  learningBenefits: string[];
}
```

## 🎵 Current Song Collection

The application includes **19 German songs** covering various themes:

### Love & Relationships
- "Keine Liebe in Dir" (Sportfreunde Stiller)
- "Ohne Dich" (Münchener Freiheit)
- "Gewinner" (Clueso)
- "Applaus, Applaus"

### Adventure & Travel
- "Aloha Heja He" (Achim Reichel)
- "Leuchtturm" (Nena)
- "Geile Zeit" (Juli)

### Technology & Space
- "Major Tom (Völlig losgelöst)" (Peter Schilling)
- "Terra Titanic" (Peter Schilling)

### Nature & Seasons
- "Junimond" (Echt)
- "Die perfekte Welle" (Juli)

### Modern Life & Social Commentary
- "Nur ein Wort" (Wir sind Helden)
- "Denkmal" (Wir sind Helden)
- "Junge" (Die Ärzte)

### Emotions & Support
- "Weinst du" (Echt)
- "Ein Kompliment" (Sportfreunde Stiller)

### Life & Gratitude
- "Geiles Leben" (Glasperlenspiel)
- "Irgendwie, Irgendwo, Irgendwann" (Nena)

### Luxury & Materialism
- "Katharine" (Steinwolke)

## 🛠️ Technology Stack

- **Frontend Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **UI Library:** Material-UI (MUI)
- **Styling:** CSS-in-JS with MUI's sx prop
- **State Management:** React useState hooks

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd Card

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📝 Adding New Content

### Adding New Vocabulary
1. Open `src/data/vocabulary.ts`
2. Add new pairs to the `vocabulary` array:
```typescript
{ german: "New German Word", english: "English Translation" }
```