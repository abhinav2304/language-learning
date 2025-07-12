# Language Learning

A comprehensive React + TypeScript application for learning German through interactive games and song-based learning.

## 🎯 Project Overview

This application provides multiple interactive modes for learning German vocabulary, grammar, and cultural context through games and popular German songs.

## 🏗️ Project Structure

```
language-learning/
├── public/                          # Static assets
│   └── vite.svg
├── src/
│   ├── components/                  # React components
│   │   ├── VocabularyGame.tsx      # Vocabulary matching game (per-song)
│   │   ├── TypingGame.tsx          # Typing practice game (per-song)
│   │   ├── LyricsGame.tsx          # Lyrics matching with pre-loaded songs
│   │   ├── LyricsViewer.tsx        # Bilingual lyrics display
│   │   └── SongThemes.tsx          # Song themes and information display
│   ├── data/                       # Data files (modular, per-song)
│   │   ├── vocabulary/             # One file per song: unique German words & English translations
│   │   ├── lyrics-german/          # One file per song: German lyrics (array of strings)
│   │   ├── lyrics-english/         # One file per song: English lyrics (array of strings)
│   │   ├── song-themes/            # One file per song: metadata, themes, context, learning benefits
│   │   ├── songs/                  # One file per song: bilingual lyrics pairs
│   │   ├── vocabulary.ts           # Loader for all vocabularies
│   │   └── song-themes/index.ts    # Loader for all song themes
│   ├── assets/                     # Static assets
│   │   └── react.svg
│   ├── App.tsx                     # Main application component
│   ├── App.css                     # Application styles
│   ├── index.css                   # Global styles
│   ├── main.tsx                    # Application entry point
│   └── vite-env.d.ts               # Vite type definitions
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite build configuration (PWA support)
└── README.md                       # This documentation
```

## 🎮 Game Modes

### 1. Vocabulary Matching Game
- **Component:** `VocabularyGame.tsx`
- **Data Source:** `src/data/vocabulary/`
- **Features:**
  - Match German words with English translations
  - Randomized word pairs
  - Score tracking
  - Multiple rounds
  - **Song selection:** Practice vocabulary for a specific song
  - **Pagination:** 5 pairs per page

### 2. Typing Game
- **Component:** `TypingGame.tsx`
- **Data Source:** `src/data/vocabulary/`
- **Features:**
  - Type German words based on English prompts
  - Real-time feedback
  - Forgiving input: accepts minor typos, ignores diacritics, accepts any correct variant
  - **Song selection:** Practice vocabulary for a specific song
  - Score tracking

### 3. Lyrics Matching Game
- **Component:** `LyricsGame.tsx`
- **Data Source:** `src/data/songs/`
- **Features:**
  - Match German lyrics with English translations
  - Pre-loaded song selection
  - Line-by-line matching
  - Song-specific practice

### 4. Lyrics Viewer
- **Component:** `LyricsViewer.tsx`
- **Data Source:** `src/data/songs/`
- **Features:**
  - Bilingual lyrics display
  - Song selection dropdown
  - Line-by-line reading
  - Cultural context

### 5. Song Themes
- **Component:** `SongThemes.tsx`
- **Data Source:** `src/data/song-themes/`
- **Features:**
  - Browse all available songs
  - View themes, vocabulary, cultural context, and learning benefits

## 📊 Data Organization

- **Vocabulary:** `src/data/vocabulary/` (one file per song, unique pairs)
- **Lyrics:** `src/data/lyrics-german/` and `src/data/lyrics-english/` (one file per song, array of lines)
- **Song Themes:** `src/data/song-themes/` (one file per song, rich metadata)
- **Bilingual Lyrics:** `src/data/songs/` (one file per song, array of German/English pairs)
- **Automated Indexing:** Each data folder has a `generate-index.ts` script to keep `index.ts` up-to-date

## 🆕 Features & Improvements
- **Modular, per-song data:** No more combined files; everything is scalable and easy to maintain
- **Type-safe:** All data and loaders use TypeScript types
- **PWA/Offline support:** The app works offline and can be installed as a PWA
- **No data duplication:** All data is loaded from a single source of truth per song
- **Song-wise practice:** Both Vocabulary and Typing games allow you to select a song and practice only its words

## 🛠️ Technology Stack

- **Frontend Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **UI Library:** Material-UI (MUI)
- **Styling:** CSS-in-JS with MUI's sx prop
- **State Management:** React useState hooks
- **PWA:** vite-plugin-pwa

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd language-learning

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📝 Adding New Content

### Adding New Vocabulary
1. Add a new file under `src/data/vocabulary/` for your song (e.g., `mein-song.ts`)
2. Export an array of `{ german, english }` pairs
3. Run the `generate-index.ts` script in the folder to update the index

### Adding New Lyrics
1. Add a new file under `src/data/lyrics-german/` and `src/data/lyrics-english/` for your song
2. Export an array of strings (one per line)
3. Run the `generate-index.ts` script in the folder to update the index

### Adding New Song Themes
1. Add a new file under `src/data/song-themes/` for your song
2. Export a `SongTheme` object with all required fields
3. Run the `generate-index.ts` script in the folder to update the index

### Adding New Bilingual Lyrics
1. Add a new file under `src/data/songs/` for your song
2. Export a `SongLyrics` object with an array of `{ german, english }` pairs
3. Run the `generate-index.ts` script in the folder to update the index

## 📦 Automated Indexing
- Each data folder has a `generate-index.ts` script
- Run the script after adding/removing files to keep `index.ts` up-to-date

## 🌐 PWA & Offline Use
- The app is installable as a PWA and works offline
- Build with `npm run build` and serve with `npm run preview` for offline testing

---

For more details, see the codebase and comments in each file.