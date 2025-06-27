export interface VocabularyPair {
  german: string;
  english: string;
}

export interface VocabularySet {
  id: number;
  name: string;
  pairs: VocabularyPair[];
}

export const vocabularySets: VocabularySet[] = [
  // Set 1
  {
    id: 1,
    name: "Set 1",
    pairs: [
      { german: "Du", english: "You" },
      { german: "trägst", english: "carry" },
      { german: "keine", english: "no / not any" },
      { german: "Liebe", english: "love" },
      { german: "in", english: "in" },
    ],
  },
  // Set 2
  {
    id: 2,
    name: "Set 2",
    pairs: [
      { german: "dir", english: "you (dative)" },
      { german: "ziehst", english: "pull / draw" },
      { german: "nervös", english: "nervous(ly)" },
      { german: "an", english: "on / at" },
      { german: "deiner", english: "your (fem. dative)" },
    ],
  },
  // Set 3
  {
    id: 3,
    name: "Set 3",
    pairs: [
      { german: "Zigarette", english: "cigarette" },
      { german: "hast", english: "have" },
      { german: "das", english: "the / that" },
      { german: "Rauchen", english: "smoking" },
      { german: "wieder", english: "again" },
    ],
  },
  // Set 4
  {
    id: 4,
    name: "Set 4",
    pairs: [
      { german: "angefangen", english: "started" },
      { german: "fragst", english: "ask" },
      { german: "mich", english: "me" },
      { german: "nach", english: "after / about" },
      { german: "meinem", english: "my (masc. dative)" },
    ],
  },
  // Set 5
  {
    id: 5,
    name: "Set 5",
    pairs: [
      { german: "Befinden", english: "well-being / condition" },
      { german: "Wie", english: "How / As" },
      { german: "du", english: "you" },
      { german: "siehst", english: "see" },
      { german: "ist", english: "is" },
    ],
  },
  // Set 6
  {
    id: 6,
    name: "Set 6",
    pairs: [
      { german: "es", english: "it" },
      { german: "mir", english: "me (dative)" },
      { german: "gut", english: "well / good" },
      { german: "ergangen", english: "fared" },
      { german: "schweigst", english: "are silent" },
    ],
  },
  // Set 7
  {
    id: 7,
    name: "Set 7",
    pairs: [
      { german: "und", english: "and" },
      { german: "schlägst", english: "cast / lower" },
      { german: "die", english: "the (fem./pl.)" },
      { german: "Augen", english: "eyes" },
      { german: "nieder", english: "down" },
    ],
  },
  // Set 8
  {
    id: 8,
    name: "Set 8",
    pairs: [
      { german: "Mit", english: "With" },
      { german: "deinem", english: "your (masc./neut. dative)" },
      { german: "neuen", english: "new" },
      { german: "Freund", english: "friend / boyfriend" },
      { german: "schon", english: "already" },
    ],
  },
  // Set 9
  {
    id: 9,
    name: "Set 9",
    pairs: [
      { german: "vorbei", english: "over / past" },
      { german: "Es", english: "It" },
      { german: "scheint", english: "seems" },
      { german: "passiert", english: "happens" },
      { german: "immer", english: "always" },
    ],
  },
  // Set 10
  {
    id: 10,
    name: "Set 10",
    pairs: [
      { german: "Kannst", english: "can" },
      { german: "nie", english: "never" },
      { german: "lange", english: "long" },
      { german: "bei", english: "with / at" },
      { german: "jemandem", english: "someone" },
    ],
  },
  // Set 11
  {
    id: 11,
    name: "Set 11",
    pairs: [
      { german: "sein", english: "to be" },
      { german: "bist", english: "are" },
      { german: "immernoch", english: "still" },
      { german: "verdammt", english: "damned" },
      { german: "hübsch", english: "pretty" },
    ],
  },
  // Set 12
  {
    id: 12,
    name: "Set 12",
    pairs: [
      { german: "anzuschauen", english: "to look at" },
      { german: "Doch", english: "But" },
      { german: "ich", english: "I" },
      { german: "würde", english: "would" },
      { german: "nicht", english: "not" },
    ],
  },
  // Set 13
  {
    id: 13,
    name: "Set 13",
    pairs: [
      { german: "allzu", english: "too" },
      { german: "darauf", english: "on that" },
      { german: "bauen", english: "rely / build" },
      { german: "Denn", english: "Because" },
      { german: "für", english: "for" },
    ],
  },
  // Set 14
  {
    id: 14,
    name: "Set 14",
    pairs: [
      { german: "mich", english: "me" },
      { german: "irgendwen", english: "anyone" },
      { german: "nachzutrauern", english: "to mourn after" },
      { german: "macht", english: "makes" },
      { german: "keinen", english: "no / none" },
    ],
  },
  // Set 15
  {
    id: 15,
    name: "Set 15",
    pairs: [
      { german: "Sinn", english: "sense / meaning" },
      { german: "mehr", english: "more" },
      { german: "Dich", english: "You (accusative)" },
      { german: "zu", english: "to" },
      { german: "vergessen", english: "forget" },
    ],
  },
  // Set 16
  {
    id: 16,
    name: "Set 16",
    pairs: [
      { german: "war", english: "was" },
      { german: "sehr", english: "very" },
      { german: "schwer", english: "difficult" },
      { german: "Deine", english: "Your" },
      { german: "Augen", english: "eyes" },
    ],
  },
  // Set 17
  {
    id: 17,
    name: "Set 17",
    pairs: [
      { german: "seh'n", english: "look" },
      { german: "verzweifelt", english: "desperate" },
      { german: "Lachen", english: "laugh" },
      { german: "klingt", english: "sounds" },
      { german: "so", english: "so" },
    ],
  },
  // Set 18
  {
    id: 18,
    name: "Set 18",
    pairs: [
      { german: "aufgesetzt", english: "forced / fake" },
      { german: "Ich", english: "I" },
      { german: "habe", english: "have" },
      { german: "dich", english: "you (accusative)" },
      { german: "noch", english: "still / yet" },
    ],
  },
  // Set 19
  {
    id: 19,
    name: "Set 19",
    pairs: [
      { german: "nie", english: "never" },
      { german: "gesehen", english: "seen" },
      { german: "ob", english: "if / whether" },
      { german: "wir", english: "we" },
      { german: "uns", english: "us / ourselves" },
    ],
  },
  // Set 20
  {
    id: 20,
    name: "Set 20",
    pairs: [
      { german: "wiedersehen", english: "see again" },
      { german: "gibt", english: "there is / are" },
      { german: "kein", english: "no / none" },
      { german: "Zurück", english: "return / back" },
      { german: "brauchst", english: "need" },
    ],
  },
  // Set 21
  {
    id: 21,
    name: "Set 21",
    pairs: [
      { german: "nicht", english: "not" },
      { german: "mehr", english: "anymore" },
    ],
  },
];

export const getRandomVocabularySet = (): VocabularySet => {
  const randomIndex = Math.floor(Math.random() * vocabularySets.length);
  return vocabularySets[randomIndex];
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}; 