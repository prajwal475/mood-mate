export interface MusicProfile {
  age: number
  favGenre: string
  bpm: number
  genreFrequencies: Record<string, string>
  anxiety: number
  depression: number
  insomnia: number
  ocd: number
}

export interface MoodMusicRecommendation {
  genre: string
  bpm: number
  artists: string[]
  playlist: string
  reason: string
}

// Map moods to mental health indicators and genres
const moodToGenreMap: Record<string, string[]> = {
  happy: ["Pop", "Latin", "K pop", "Rap"],
  sad: ["Lofi", "Classical", "Jazz", "R&B"],
  stressed: ["Lofi", "Classical", "Jazz", "Folk"],
  calm: ["Classical", "Jazz", "Lofi", "Folk"],
  energetic: ["EDM", "Rap", "Hip hop", "Latin"],
  romantic: ["R&B", "Pop", "Jazz", "Latin"],
  bored: ["EDM", "K pop", "Rap", "Video game music"],
  adventurous: ["Latin", "K pop", "EDM", "Hip hop"],
}

// Map mental health levels to BPM ranges
const mentalHealthToBPM: Record<string, { min: number; max: number }> = {
  anxious: { min: 60, max: 90 }, // Calming
  depressed: { min: 100, max: 130 }, // Uplifting
  insomniac: { min: 50, max: 80 }, // Very calming
  normal: { min: 100, max: 150 }, // Energetic
}

export function getMusicRecommendationsByMood(
  mood: string,
  mentalHealthScore: { anxiety: number; depression: number; insomnia: number },
): MoodMusicRecommendation[] {
  const genres = moodToGenreMap[mood.toLowerCase()] || moodToGenreMap["happy"]

  // Calculate BPM range based on mental health
  let bpmRange = mentalHealthToBPM["normal"]
  if (mentalHealthScore.anxiety > 5) bpmRange = mentalHealthToBPM["anxious"]
  if (mentalHealthScore.depression > 3) bpmRange = mentalHealthToBPM["depressed"]
  if (mentalHealthScore.insomnia > 3) bpmRange = mentalHealthToBPM["insomniac"]

  const recommendations: MoodMusicRecommendation[] = genres.map((genre) => ({
    genre,
    bpm: Math.floor((bpmRange.min + bpmRange.max) / 2),
    artists: getArtistsByGenre(genre),
    playlist: `${mood}-${genre.toLowerCase().replace(/\s+/g, "-")}`,
    reason: getMoodGenreReason(mood, genre),
  }))

  return recommendations
}

function getArtistsByGenre(genre: string): string[] {
  const artistMap: Record<string, string[]> = {
    Pop: ["Taylor Swift", "The Weeknd", "Dua Lipa", "Ed Sheeran"],
    Latin: ["Bad Bunny", "J Balvin", "Karol G", "Rosalía"],
    "K pop": ["BTS", "BLACKPINK", "Stray Kids", "NewJeans"],
    Rap: ["Drake", "Kendrick Lamar", "Nicki Minaj", "Cardi B"],
    Lofi: ["Lofi Girl", "Joji", "Clairo", "Snail House"],
    Classical: ["Mozart", "Beethoven", "Bach", "Chopin"],
    Jazz: ["Miles Davis", "John Coltrane", "Ella Fitzgerald", "Duke Ellington"],
    "R&B": ["The Weeknd", "Usher", "Alicia Keys", "Frank Ocean"],
    EDM: ["Calvin Harris", "David Guetta", "Daft Punk", "Deadmau5"],
    "Hip hop": ["Jay-Z", "Nas", "Tupac", "Biggie"],
    Folk: ["Bob Dylan", "Joan Baez", "Joni Mitchell", "Simon & Garfunkel"],
    Metal: ["Metallica", "Iron Maiden", "Black Sabbath", "Slayer"],
    Country: ["Taylor Swift", "Morgan Wallen", "Luke Combs", "Carrie Underwood"],
    Gospel: ["Mahalia Jackson", "Kirk Franklin", "Tye Tribbett", "Marvin Sapp"],
    "Video game music": ["Koji Kondo", "Nobuo Uematsu", "Manabu Namuchi", "Akira Yamaoka"],
  }
  return artistMap[genre] || ["Various Artists"]
}

function getMoodGenreReason(mood: string, genre: string): string {
  const reasons: Record<string, Record<string, string>> = {
    happy: {
      Pop: "Uplifting pop beats to celebrate your happiness",
      Latin: "Energetic Latin rhythms to keep the party going",
      "K pop": "Vibrant K-pop energy to amplify your joy",
      Rap: "Confident rap flows to match your positive vibes",
    },
    sad: {
      Lofi: "Gentle lofi beats for emotional reflection",
      Classical: "Soothing classical music for comfort",
      Jazz: "Smooth jazz to ease your sadness",
      "R&B": "Soulful R&B for emotional connection",
    },
    stressed: {
      Lofi: "Calming lofi to reduce stress",
      Classical: "Peaceful classical for relaxation",
      Jazz: "Smooth jazz to ease tension",
      Folk: "Gentle folk for stress relief",
    },
    calm: {
      Classical: "Serene classical for deep calm",
      Jazz: "Relaxing jazz for tranquility",
      Lofi: "Peaceful lofi for meditation",
      Folk: "Gentle folk for inner peace",
    },
    energetic: {
      EDM: "High-energy EDM to fuel your energy",
      Rap: "Powerful rap to keep you pumped",
      "Hip hop": "Dynamic hip-hop for motivation",
      Latin: "Energetic Latin beats for movement",
    },
    romantic: {
      "R&B": "Smooth R&B for romantic moments",
      Pop: "Romantic pop for connection",
      Jazz: "Intimate jazz for romance",
      Latin: "Passionate Latin for love",
    },
    bored: {
      EDM: "Exciting EDM to break the boredom",
      "K pop": "Fresh K-pop to spark interest",
      Rap: "Engaging rap to entertain",
      "Video game music": "Fun video game music for adventure",
    },
    adventurous: {
      Latin: "Adventurous Latin rhythms",
      "K pop": "Exciting K-pop for exploration",
      EDM: "Thrilling EDM for adventure",
      "Hip hop": "Bold hip-hop for new experiences",
    },
  }
  return reasons[mood.toLowerCase()]?.[genre] || `${genre} for your ${mood} mood`
}

export function getGenresByMentalHealth(anxiety: number, depression: number, insomnia: number): string[] {
  const genres: string[] = []

  if (anxiety > 5) genres.push("Classical", "Lofi", "Jazz")
  if (depression > 3) genres.push("Pop", "Latin", "K pop")
  if (insomnia > 3) genres.push("Lofi", "Classical", "Folk")

  return genres.length > 0 ? genres : ["Pop", "Jazz", "Lofi"]
}
