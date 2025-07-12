export function normalize(str: string) {
  return str
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/ß/g, 'ss')
    .toLowerCase()
    .trim();
}

export function levenshtein(a: string, b: string): number {
  const matrix = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = 1 + Math.min(
          matrix[i - 1][j],
          matrix[i][j - 1],
          matrix[i - 1][j - 1]
        );
      }
    }
  }
  return matrix[a.length][b.length];
}

export function titleToLyricsFile(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function maskAnswerInContext(sentence: string, answer: string): string {
  if (!answer) return sentence;
  // Mask all whole-word, case-insensitive matches
  const regex = new RegExp(`\\b${answer.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&')}\\b`, 'gi');
  return sentence.replace(regex, '<span style="color:#1976d2;font-weight:bold;">_____</span>');
}

export const POSITIVE_MESSAGES = [
  'Great job!',
  'Awesome!',
  'Well done!',
  'Super!',
  'You got it!',
  'Keep it up!',
  'Fantastic!',
  'Brilliant!'
];

export function getRandomMessage() {
  return POSITIVE_MESSAGES[Math.floor(Math.random() * POSITIVE_MESSAGES.length)];
}

// Fisher-Yates shuffle for array
export function shuffleArray<T>(array: T[]): T[] {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Sound management
const correctSound = typeof Audio !== 'undefined' ? new Audio('/correct.mp3') : null;
const incorrectSound = typeof Audio !== 'undefined' ? new Audio('/incorrect.mp3') : null;

export function playSound(type: 'correct' | 'incorrect', muted: boolean) {
  if (muted) return;
  if (type === 'correct' && correctSound) {
    correctSound.currentTime = 0; 
    correctSound.play();
  } else if (type === 'incorrect' && incorrectSound) {
    incorrectSound.currentTime = 0; 
    incorrectSound.play();
  }
}

export function getMuteSetting() {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('typinggame-mute') === 'true';
} 