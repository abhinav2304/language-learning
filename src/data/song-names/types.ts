export interface SongLyrics {
  id: string;
  title: string;
  pairs: Array<{
    german: string;
    english: string;
  }>;
} 