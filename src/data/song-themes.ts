export interface SongTheme {
  id: string;
  title: string;
  artist: string;
  year: string;
  themes: string[];
  vocabulary: string[];
  culturalContext: string;
  learningBenefits: string[];
  difficulty?: number;
  youtube?: string;
}

export const songThemes: SongTheme[] = [
  {
    id: "80-millionen",
    title: "80 Millionen",
    artist: "Max Giesinger",
    year: "2016",
    themes: ["Love", "Destiny", "Statistics", "Urban life", "Chance encounters"],
    vocabulary: ["Millionen", "Begegnung", "Chance", "Wahrscheinlichkeit", "Kometen", "Großstadt", "Ufer"],
    culturalContext: "A modern German pop song about finding love among 80 million people in Germany. The song uses statistics and probability metaphors to describe the unlikely nature of finding true love, reflecting contemporary German urban life and the search for connection in a crowded world.",
    learningBenefits: ["Numbers and statistics", "Urban vocabulary", "Probability terms", "Modern German pop", "Metaphorical expressions"]
  },
  {
    id: "aloha-heja-he",
    title: "Aloha Heja He",
    artist: "Achim Reichel",
    year: "1991",
    themes: ["Travel", "Paradise", "Adventure", "Cultural exchange"],
    vocabulary: ["Welt", "Reise", "Paradies", "Boot", "Kapitän", "Fremde"],
    culturalContext: "A sailor's tale about discovering paradise in Zanzibar, reflecting German fascination with exotic travel and cultural encounters. The song became a huge hit in Germany.",
    learningBenefits: ["Travel vocabulary", "Maritime terms", "Cultural exchange", "Adventure language"]
  },
  {
    id: "applaus-applaus",
    title: "Applaus, Applaus",
    artist: "Various",
    year: "2000s",
    themes: ["Appreciation", "Gratitude", "Support", "Transformation"],
    vocabulary: ["Applaus", "Dank", "Worte", "Herz", "Begeistern", "Wünschen"],
    culturalContext: "A song about deep appreciation for someone who brings joy and support, using metaphors like sextant and compass to describe guidance and transformation.",
    learningBenefits: ["Gratitude vocabulary", "Metaphorical language", "Emotional expressions", "Support terms"]
  },
  {
    id: "das-groesste",
    title: "Sportfreunde Stiller - Ein Kompliment",
    artist: "Sportfreunde Stiller",
    year: "2002",
    themes: ["Compliments", "Appreciation", "Friendship", "Gratitude"],
    vocabulary: ["Kompliment", "Freund", "Dank", "Schön", "Wert", "Geste"],
    culturalContext: "A heartfelt song about giving and receiving compliments, emphasizing the importance of showing appreciation to friends and loved ones.",
    learningBenefits: ["Social interaction vocabulary", "Polite expressions", "Friendship terms", "Gratitude language"]
  },
  {
    id: "das-ist-dein-leben",
    title: "Das ist dein Leben",
    artist: "Philipp Dittberner",
    year: "2017",
    themes: ["Life reflection", "Self-discovery", "Emotions", "Resilience", "Personal growth"],
    vocabulary: ["Leben", "Lachen", "Verstehen", "Zeit", "Fremd", "Vermissen", "Fliegen", "Gehen", "Zweifel", "Happy End"],
    culturalContext: "A modern German pop song about the ups and downs of life, self-reflection, and the search for meaning. 'Das ist dein Leben' encourages listeners to accept themselves and embrace the unpredictability of life.",
    learningBenefits: ["Life and emotion vocabulary", "Expressions of self-reflection", "Describing personal experiences", "Modern German pop language"],
    difficulty: 2,
    youtube: "https://www.youtube.com/watch?v=QvQwQKc0U2A"
  },
  {
    id: "denkmal",
    title: "Denkmal",
    artist: "Wir sind Helden",
    year: "2003",
    themes: ["Public recognition", "Love", "Destruction", "Privacy"],
    vocabulary: ["Denkmal", "Stein", "Zerstörung", "Liebe", "Öffentlichkeit", "Privat"],
    culturalContext: "A commentary on how public recognition can affect private relationships, using the metaphor of a monument to explore the tension between public and private life.",
    learningBenefits: ["Public/private vocabulary", "Destruction terms", "Love expressions", "Social commentary language"]
  },
  {
    id: "die-perfekte-welle",
    title: "Die perfekte Welle",
    artist: "Juli",
    year: "2004",
    themes: ["Surfing", "Perfection", "Flow", "Nature", "Achievement"],
    vocabulary: ["Welle", "Perfekt", "Surfen", "Meer", "Natur", "Gefühl"],
    culturalContext: "A metaphor for finding the perfect moment in life, using surfing as an analogy. The song became very popular in Germany and is often associated with summer and beach culture.",
    learningBenefits: ["Sports vocabulary", "Metaphorical language", "Nature terms", "Achievement expressions"]
  },
  {
    id: "echt-junimond",
    title: "Echt - Junimond",
    artist: "Echt",
    year: "1999",
    themes: ["Summer love", "Romance", "Nature", "Seasonal beauty"],
    vocabulary: ["Juni", "Mond", "Sommer", "Liebe", "Natur", "Schönheit"],
    culturalContext: "A romantic song about summer love, capturing the magic of June nights and the beauty of nature during the summer months.",
    learningBenefits: ["Seasonal vocabulary", "Romantic expressions", "Nature descriptions", "Poetic language"]
  },
  {
    id: "echt-weinst-du",
    title: "Weinst du",
    artist: "Echt",
    year: "1999",
    themes: ["Sadness", "Tears", "Emotional support", "Comfort"],
    vocabulary: ["Weinen", "Tränen", "Traurig", "Trost", "Regen", "Gefühl"],
    culturalContext: "A gentle song about comforting someone who is crying, using rain as a metaphor for tears and emotional release.",
    learningBenefits: ["Emotional vocabulary", "Weather metaphors", "Comfort expressions", "Sensory language"]
  },
  {
    id: "es-ist-vorbei",
    title: "Juli - Geile Zeit",
    artist: "Juli",
    year: "2004",
    themes: ["Youth", "Freedom", "Adventure", "Living in the moment"],
    vocabulary: ["Zeit", "Freiheit", "Jugend", "Abenteuer", "Leben", "Augenblick"],
    culturalContext: "A celebration of youth and freedom, capturing the spirit of young people in Germany. The song became an anthem for a generation seeking independence and adventure.",
    learningBenefits: ["Youth culture vocabulary", "Expressions of freedom", "Contemporary German", "Positive emotions"]
  },
  {
    id: "glasperlenspiel-geiles-leben",
    title: "Glasperlenspiel - Geiles Leben",
    artist: "Glasperlenspiel",
    year: "2015",
    themes: ["Life appreciation", "Gratitude", "Happiness", "Living well"],
    vocabulary: ["Leben", "Geil", "Glück", "Dankbar", "Schön", "Wert"],
    culturalContext: "A modern German pop song celebrating life and expressing gratitude for the good things, reflecting contemporary German youth culture.",
    learningBenefits: ["Life vocabulary", "Gratitude expressions", "Modern slang", "Positive emotions"]
  },
  {
    id: "ich-kenne-nichts",
    title: "Ich kenne nichts (das so schön ist wie du)",
    artist: "RZA and Xavier Naidoo",
    year: "2002",
    themes: ["Love", "Beauty", "Romance", "Devotion", "Poetry"],
    vocabulary: ["Schön", "Liebe", "Kennen", "Kostbar", "Zelebrieren", "Morgenstern", "Bewegung"],
    culturalContext: "A beautiful German love song featuring RZA and Xavier Naidoo, combining hip-hop and soul elements. The song explores deep romantic love and the incomparable beauty of a loved one, using poetic metaphors like thunder, lightning, and the morning star.",
    learningBenefits: ["Romantic vocabulary", "Poetic expressions", "Metaphorical language", "Emotional German", "Advanced love expressions"]
  },
  {
    id: "irgendwie-irgendwo-irgendwann",
    title: "Irgendwie, Irgendwo, Irgendwann",
    artist: "Nena",
    year: "1984",
    themes: ["Hope", "Future", "Possibility", "Optimism"],
    vocabulary: ["Irgendwie", "Irgendwo", "Irgendwann", "Hoffnung", "Zukunft", "Möglichkeit"],
    culturalContext: "A hopeful song about the future and possibilities, using the famous German 'irgend-' words to express uncertainty and hope.",
    learningBenefits: ["Indefinite pronouns", "Future expressions", "Hope vocabulary", "Uncertainty terms"]
  },
  {
    id: "junge",
    title: "Junge",
    artist: "Die Ärzte",
    year: "2007",
    themes: ["Parent-child relationships", "Generation gap", "Rebellion", "Social expectations", "Humor"],
    vocabulary: ["Junge", "Lernen", "Arbeit", "Eltern", "Zukunft", "Freunde", "Nachbarn"],
    culturalContext: "A humorous German rock song that satirically portrays a parent's concerns about their rebellious child. Die Ärzte is one of Germany's most popular rock bands, known for their witty lyrics and social commentary.",
    learningBenefits: ["Family vocabulary", "Social expressions", "Humor in German", "Generational language", "Everyday conversation"]
  },
  {
    id: "keine-liebe",
    title: "Keine Liebe in Dir",
    artist: "Sportfreunde Stiller",
    year: "2002",
    themes: ["Love", "Relationships", "Emotional distance", "Self-reflection"],
    vocabulary: ["Liebe", "Herz", "Gefühl", "Mensch", "Seele", "Wahrheit"],
    culturalContext: "A popular German rock band's song about emotional emptiness and the search for genuine love. Sportfreunde Stiller is known for their thoughtful lyrics and melodic rock sound.",
    learningBenefits: ["Emotional vocabulary", "Relationship expressions", "Poetic German", "Everyday conversation phrases"]
  },
  {
    id: "leuchtturm",
    title: "Leuchtturm",
    artist: "Nena",
    year: "1983",
    themes: ["Adventure", "Romance", "Escape", "Maritime"],
    vocabulary: ["Leuchtturm", "Meer", "U-Boot", "Kapitän", "Strand", "Abenteuer"],
    culturalContext: "A romantic adventure song about escaping to a lighthouse and then on a submarine, reflecting the German fascination with maritime themes and adventure.",
    learningBenefits: ["Maritime vocabulary", "Adventure terms", "Romantic expressions", "Travel language"]
  },
  {
    id: "major-tom",
    title: "Major Tom (Völlig losgelöst)",
    artist: "Peter Schilling",
    year: "1982",
    themes: ["Space exploration", "Isolation", "Technology", "Humanity"],
    vocabulary: ["Raumschiff", "Erde", "Weltraum", "Technologie", "Menschheit", "Isolation"],
    culturalContext: "A classic German synth-pop song about space exploration and human isolation, inspired by David Bowie's Space Oddity. It's one of Germany's most famous space-themed songs.",
    learningBenefits: ["Space vocabulary", "Technology terms", "Isolation expressions", "Scientific language"]
  },
  {
    id: "muenchener-freiheit-ohne-dich",
    title: "Ohne Dich",
    artist: "Münchener Freiheit",
    year: "1984",
    themes: ["Separation", "Longing", "Love", "Emotional dependence"],
    vocabulary: ["Ohne", "Dich", "Leben", "Schlaf", "Heim", "Ruh"],
    culturalContext: "A classic German love song about the difficulty of living without someone you love. It's one of the most recognizable German songs internationally.",
    learningBenefits: ["Emotional vocabulary", "Negation with 'ohne'", "Sleep-related terms", "Home and comfort words"]
  },
  {
    id: "steinwolke-katharine",
    title: "Steinwolke - Katharine",
    artist: "Steinwolke",
    year: "2000s",
    themes: ["Infatuation", "Luxury", "Desire", "Materialism"],
    vocabulary: ["Luxus", "Limousine", "Schön", "Verlangen", "Reichtum", "Status"],
    culturalContext: "A song about material attraction and luxury, reflecting on the relationship between wealth, status, and romantic attraction.",
    learningBenefits: ["Luxury vocabulary", "Material terms", "Desire expressions", "Status-related words"]
  },
  {
    id: "terra-titanic",
    title: "Terra Titanic",
    artist: "Peter Schilling",
    year: "1984",
    themes: ["Disaster", "Hubris", "Technology failure", "Human error"],
    vocabulary: ["Titanic", "Katastrophe", "Technologie", "Fehler", "Meer", "Untergang"],
    culturalContext: "A dramatic retelling of the Titanic disaster, exploring themes of human hubris and technological failure. It's part of Peter Schilling's space and disaster-themed songs.",
    learningBenefits: ["Disaster vocabulary", "Technology terms", "Historical events", "Dramatic language"]
  },
  {
    id: "wir-sind-helden-nur-ein-wort",
    title: "Wir sind Helden - Nur ein Wort",
    artist: "Wir sind Helden",
    year: "2003",
    themes: ["Communication", "Relationships", "Misunderstanding", "Words"],
    vocabulary: ["Wort", "Sprechen", "Verstehen", "Beziehung", "Kommunikation", "Bedeutung"],
    culturalContext: "A modern German song about the power of words in relationships and how sometimes just one word can change everything.",
    learningBenefits: ["Communication vocabulary", "Relationship terms", "Abstract concepts", "Modern German expressions"]
  }
]; 