export interface LocationRecommendation {
  name: string
  type: string
  description: string
  rating: number
  distance: string
  mapsLink: string
  bestFor: string[]
}

// Mood-based location types
const moodToLocationTypes: Record<string, string[]> = {
  happy: ["Amusement Park", "Shopping Mall", "Beach", "Park", "Cafe"],
  sad: ["Quiet Park", "Library", "Spa", "Bookstore", "Cafe"],
  stressed: ["Spa", "Yoga Studio", "Park", "Garden", "Meditation Center"],
  calm: ["Garden", "Lake", "Park", "Meditation Center", "Library"],
  energetic: ["Gym", "Sports Bar", "Amusement Park", "Nightclub", "Adventure Park"],
  romantic: ["Restaurant", "Rooftop Bar", "Beach", "Park", "Movie Theater"],
  bored: ["Adventure Park", "Nightclub", "Shopping Mall", "Arcade", "Concert Venue"],
  adventurous: ["Hiking Trail", "Adventure Park", "Beach", "Mountain", "Waterfall"],
}

// Popular locations in India by type
const locationsByType: Record<string, LocationRecommendation[]> = {
  "Amusement Park": [
    {
      name: "Wonderla Amusement Park",
      type: "Amusement Park",
      description: "Thrilling rides and attractions",
      rating: 4.5,
      distance: "15-30 km",
      mapsLink: "https://maps.google.com/?q=Wonderla+Amusement+Park",
      bestFor: ["happy", "energetic", "bored"],
    },
    {
      name: "Essel World",
      type: "Amusement Park",
      description: "Family-friendly amusement park",
      rating: 4.3,
      distance: "20-40 km",
      mapsLink: "https://maps.google.com/?q=Essel+World",
      bestFor: ["happy", "energetic"],
    },
  ],
  Spa: [
    {
      name: "Ayurvedic Spa & Wellness",
      type: "Spa",
      description: "Traditional Ayurvedic treatments",
      rating: 4.7,
      distance: "5-15 km",
      mapsLink: "https://maps.google.com/?q=Ayurvedic+Spa",
      bestFor: ["stressed", "calm", "sad"],
    },
    {
      name: "Luxury Spa Resort",
      type: "Spa",
      description: "Premium spa and wellness center",
      rating: 4.6,
      distance: "10-20 km",
      mapsLink: "https://maps.google.com/?q=Luxury+Spa",
      bestFor: ["stressed", "calm"],
    },
  ],
  Park: [
    {
      name: "Lumbini Park",
      type: "Park",
      description: "Scenic park with gardens and lake",
      rating: 4.4,
      distance: "5-10 km",
      mapsLink: "https://maps.google.com/?q=Lumbini+Park",
      bestFor: ["calm", "sad", "stressed"],
    },
    {
      name: "Cubbon Park",
      type: "Park",
      description: "Beautiful urban park with walking trails",
      rating: 4.5,
      distance: "3-8 km",
      mapsLink: "https://maps.google.com/?q=Cubbon+Park",
      bestFor: ["calm", "happy", "stressed"],
    },
  ],
  Beach: [
    {
      name: "Goa Beach",
      type: "Beach",
      description: "Scenic beach with water activities",
      rating: 4.6,
      distance: "50-100 km",
      mapsLink: "https://maps.google.com/?q=Goa+Beach",
      bestFor: ["happy", "romantic", "adventurous"],
    },
    {
      name: "Kochi Beach",
      type: "Beach",
      description: "Peaceful beach with sunset views",
      rating: 4.5,
      distance: "40-80 km",
      mapsLink: "https://maps.google.com/?q=Kochi+Beach",
      bestFor: ["calm", "romantic"],
    },
  ],
  Restaurant: [
    {
      name: "Fine Dining Restaurant",
      type: "Restaurant",
      description: "Upscale dining experience",
      rating: 4.7,
      distance: "5-15 km",
      mapsLink: "https://maps.google.com/?q=Fine+Dining+Restaurant",
      bestFor: ["romantic", "happy"],
    },
    {
      name: "Rooftop Restaurant",
      type: "Restaurant",
      description: "Romantic rooftop dining",
      rating: 4.6,
      distance: "5-10 km",
      mapsLink: "https://maps.google.com/?q=Rooftop+Restaurant",
      bestFor: ["romantic", "happy"],
    },
  ],
  "Hiking Trail": [
    {
      name: "Western Ghats Trail",
      type: "Hiking Trail",
      description: "Scenic mountain hiking adventure",
      rating: 4.8,
      distance: "30-60 km",
      mapsLink: "https://maps.google.com/?q=Western+Ghats+Trail",
      bestFor: ["adventurous", "energetic"],
    },
    {
      name: "Hill Station Trek",
      type: "Hiking Trail",
      description: "Beautiful hill station trekking",
      rating: 4.7,
      distance: "40-80 km",
      mapsLink: "https://maps.google.com/?q=Hill+Station+Trek",
      bestFor: ["adventurous", "energetic"],
    },
  ],
  Cafe: [
    {
      name: "Cozy Coffee Cafe",
      type: "Cafe",
      description: "Relaxing cafe with good coffee",
      rating: 4.5,
      distance: "2-5 km",
      mapsLink: "https://maps.google.com/?q=Coffee+Cafe",
      bestFor: ["calm", "happy", "sad"],
    },
    {
      name: "Bookstore Cafe",
      type: "Cafe",
      description: "Cafe with books and quiet ambiance",
      rating: 4.6,
      distance: "3-8 km",
      mapsLink: "https://maps.google.com/?q=Bookstore+Cafe",
      bestFor: ["calm", "sad"],
    },
  ],
}

export function getLocationsByMood(mood: string): LocationRecommendation[] {
  const types = moodToLocationTypes[mood.toLowerCase()] || moodToLocationTypes["happy"]
  const locations: LocationRecommendation[] = []

  types.forEach((type) => {
    const typeLocations = locationsByType[type] || []
    locations.push(...typeLocations)
  })

  return locations
}

export function getLocationsByType(type: string): LocationRecommendation[] {
  return locationsByType[type] || []
}
