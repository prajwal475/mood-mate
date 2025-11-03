import { searchNearbyPlaces } from "./location-service"
import { getMusicRecommendationsByMood } from "./data/music-data"
import { getFoodRecommendationsByMood } from "./data/food-data"
import { getLocationsByMood } from "./data/location-data"

export interface Recommendation {
  id: string
  type: "food" | "movie" | "music" | "place" | "travel"
  title: string
  description: string
  link?: string
  rating?: number
  distance?: number
  image?: string
  action?: string
  actionUrl?: string
}

function getSwiggyCuisineLink(cuisine: string, city = "bangalore"): string {
  const cuisineMap: Record<string, string> = {
    Italian: "italian",
    Chinese: "chinese",
    Indian: "indian",
    "Fast Food": "fastfood",
    Desserts: "desserts",
    Healthy: "healthy",
    "Comfort Food": "comfort",
    Spicy: "spicy",
    Vegetarian: "vegetarian",
  }

  const cuisineSlug = cuisineMap[cuisine] || cuisine.toLowerCase().replace(/\s+/g, "-")
  return `https://www.swiggy.com/search?query=${encodeURIComponent(cuisine)}`
}

function getZomatoCuisineLink(cuisine: string): string {
  return `https://www.zomato.com/search?q=${encodeURIComponent(cuisine)}`
}

function getBookMyShowMovieLink(mood: string): string {
  const movieGenreMap: Record<string, string> = {
    happy: "comedy",
    sad: "drama",
    stressed: "thriller",
    calm: "documentary",
    energetic: "action",
    romantic: "romance",
    bored: "trending",
    adventurous: "adventure",
  }

  const genre = movieGenreMap[mood.toLowerCase()] || "movies"
  return `https://www.bookmyshow.com/search/cinemasearch?query=${encodeURIComponent(genre)}`
}

function getSpotifyMoodPlaylistLink(mood: string): string {
  const genreMap: Record<string, string> = {
    happy: "happy party hits",
    sad: "sad ballads",
    stressed: "chill lo-fi beats",
    calm: "peaceful meditation",
    energetic: "high energy workout",
    romantic: "romantic covers",
    bored: "hip-hop party",
    adventurous: "party hits",
  }

  const searchQuery = genreMap[mood.toLowerCase()] || "mood"
  return `https://open.spotify.com/search/${encodeURIComponent(searchQuery)}/playlists`
}

export async function getRecommendations(
  mood: string,
  latitude: number,
  longitude: number,
  activities?: string[],
  mentalHealth?: { anxiety: number; depression: number; insomnia: number },
): Promise<Recommendation[]> {
  const recommendations: Recommendation[] = []

  // Get music recommendations from dataset
  const musicRecs = getMusicRecommendationsByMood(mood, mentalHealth || { anxiety: 0, depression: 0, insomnia: 0 })
  recommendations.push(
    ...musicRecs.map((rec) => {
      const genreToPlaylist: Record<string, string> = {
        "Hip-Hop": "hip-hop party hits",
        Rap: "rap workout",
        "R&B": "r&b vibes",
        Pop: "pop party",
        Rock: "rock anthems",
        Jazz: "smooth jazz",
        Classical: "classical relaxation",
        Electronic: "electronic beats",
        EDM: "edm party",
        Indie: "indie chill",
        Folk: "folk acoustic",
        Country: "country hits",
        Metal: "metal headbangers",
        "K-Pop": "k-pop party",
        Bollywood: "bollywood hits",
      }
      const playlistQuery = genreToPlaylist[rec.genre] || rec.genre
      const playlistLink = `https://open.spotify.com/search/${encodeURIComponent(playlistQuery)}/playlists`

      return {
        id: `music-${rec.genre}`,
        type: "music" as const,
        title: `${rec.genre} Playlist - ${rec.bpm} BPM`,
        description: rec.reason,
        link: playlistLink,
        action: "Play on Spotify",
        actionUrl: playlistLink,
        image: "/happy-music.jpg",
      }
    }),
  )

  // Get food recommendations from dataset
  const foodRecs = getFoodRecommendationsByMood(mood)
  recommendations.push(
    ...foodRecs.map((rec) => ({
      id: `food-${rec.cuisine}`,
      type: "food" as const,
      title: `${rec.cuisine} Cuisine`,
      description: rec.reason,
      link: getSwiggyCuisineLink(rec.cuisine),
      action: "Order on Swiggy",
      actionUrl: getSwiggyCuisineLink(rec.cuisine),
      rating: rec.healthScore,
      image: "/celebration-food.jpg",
    })),
  )

  // Get location recommendations from dataset
  const locationRecs = getLocationsByMood(mood)
  recommendations.push(
    ...locationRecs.map((rec) => ({
      id: `location-${rec.name}`,
      type: "place" as const,
      title: rec.name,
      description: rec.description,
      link: rec.mapsLink,
      action: "View on Maps",
      actionUrl: rec.mapsLink,
      rating: rec.rating,
      distance: Number.parseFloat(rec.distance),
      image: "/sunny-city-park.png",
    })),
  )

  // Add mood-based movie recommendations
  const movieRecommendations: Record<string, Recommendation> = {
    happy: {
      id: "movie-happy",
      type: "movie",
      title: "Comedy & Feel-Good Movies",
      description: "Laugh and celebrate with the best comedies",
      link: getBookMyShowMovieLink("happy"),
      action: "Book Tickets",
      actionUrl: getBookMyShowMovieLink("happy"),
      image: "/comedy-movie.png",
    },
    sad: {
      id: "movie-sad",
      type: "movie",
      title: "Inspiring & Uplifting Movies",
      description: "Watch stories that inspire and motivate",
      link: getBookMyShowMovieLink("sad"),
      action: "Book Tickets",
      actionUrl: getBookMyShowMovieLink("sad"),
      image: "/inspiring-movie.jpg",
    },
    stressed: {
      id: "movie-stressed",
      type: "movie",
      title: "Relaxing & Peaceful Movies",
      description: "Calm films to ease your stress",
      link: getBookMyShowMovieLink("stressed"),
      action: "Book Tickets",
      actionUrl: getBookMyShowMovieLink("stressed"),
      image: "/relaxing-movie.jpg",
    },
    calm: {
      id: "movie-calm",
      type: "movie",
      title: "Nature Documentaries",
      description: "Explore the beauty of nature",
      link: getBookMyShowMovieLink("calm"),
      action: "Book Tickets",
      actionUrl: getBookMyShowMovieLink("calm"),
      image: "/nature-documentary.png",
    },
    energetic: {
      id: "movie-energetic",
      type: "movie",
      title: "Action & Adventure Movies",
      description: "Thrilling movies to match your energy",
      link: getBookMyShowMovieLink("energetic"),
      action: "Book Tickets",
      actionUrl: getBookMyShowMovieLink("energetic"),
      image: "/action-movie.png",
    },
    romantic: {
      id: "movie-romantic",
      type: "movie",
      title: "Romance Movies",
      description: "Love stories for couples",
      link: getBookMyShowMovieLink("romantic"),
      action: "Book Tickets",
      actionUrl: getBookMyShowMovieLink("romantic"),
      image: "/romantic-movie.jpg",
    },
    bored: {
      id: "movie-bored",
      type: "movie",
      title: "Trending & Latest Movies",
      description: "Latest and most popular films",
      link: getBookMyShowMovieLink("bored"),
      action: "Book Tickets",
      actionUrl: getBookMyShowMovieLink("bored"),
      image: "/trending-movie.jpg",
    },
    adventurous: {
      id: "movie-adventurous",
      type: "movie",
      title: "Travel & Adventure Films",
      description: "Explore the world through films",
      link: getBookMyShowMovieLink("adventurous"),
      action: "Book Tickets",
      actionUrl: getBookMyShowMovieLink("adventurous"),
      image: "/travel-adventure.png",
    },
  }

  const movieRec = movieRecommendations[mood.toLowerCase()] || movieRecommendations.happy
  recommendations.push(movieRec)

  // Add travel recommendations
  const travelRecommendations: Record<string, Recommendation> = {
    happy: {
      id: "travel-happy",
      type: "travel",
      title: "Weekend Getaway",
      description: "Plan a fun trip with friends",
      link: "https://www.makemytrip.com",
      action: "Plan Trip",
      actionUrl: "https://www.makemytrip.com",
      image: "/weekend-getaway.jpg",
    },
    sad: {
      id: "travel-sad",
      type: "travel",
      title: "Spiritual & Wellness Retreat",
      description: "Visit peaceful destinations for rejuvenation",
      link: "https://www.makemytrip.com",
      action: "Explore Retreats",
      actionUrl: "https://www.makemytrip.com",
      image: "/wellness-retreat.jpg",
    },
    stressed: {
      id: "travel-stressed",
      type: "travel",
      title: "Relaxation Getaway",
      description: "Plan a peaceful trip to destress",
      link: "https://www.makemytrip.com",
      action: "Book Getaway",
      actionUrl: "https://www.makemytrip.com",
      image: "/relaxation-getaway.jpg",
    },
    calm: {
      id: "travel-calm",
      type: "travel",
      title: "Nature & Hill Station Trip",
      description: "Visit serene hill stations",
      link: "https://www.makemytrip.com",
      action: "Explore Destinations",
      actionUrl: "https://www.makemytrip.com",
      image: "/hill-station.jpg",
    },
    energetic: {
      id: "travel-energetic",
      type: "travel",
      title: "Adventure Trip",
      description: "Plan an exciting adventure",
      link: "https://www.makemytrip.com",
      action: "Book Adventure",
      actionUrl: "https://www.makemytrip.com",
      image: "/adventure-trip.jpg",
    },
    romantic: {
      id: "travel-romantic",
      type: "travel",
      title: "Romantic Getaway",
      description: "Plan a romantic trip for two",
      link: "https://www.makemytrip.com",
      action: "Book Honeymoon",
      actionUrl: "https://www.makemytrip.com",
      image: "/romantic-getaway.jpg",
    },
    bored: {
      id: "travel-bored",
      type: "travel",
      title: "Spontaneous Trip",
      description: "Plan a last-minute adventure",
      link: "https://www.makemytrip.com",
      action: "Book Now",
      actionUrl: "https://www.makemytrip.com",
      image: "/spontaneous-trip.jpg",
    },
    adventurous: {
      id: "travel-adventurous",
      type: "travel",
      title: "International Travel",
      description: "Plan your next international adventure",
      link: "https://www.makemytrip.com",
      action: "Explore World",
      actionUrl: "https://www.makemytrip.com",
      image: "/international-travel.jpg",
    },
  }

  const travelRec = travelRecommendations[mood.toLowerCase()] || travelRecommendations.happy
  recommendations.push(travelRec)

  // Filter by activities if provided
  let filteredRecs = recommendations
  if (activities && activities.length > 0) {
    const activityMap: Record<string, string[]> = {
      Eating: ["food"],
      "Watching Movies": ["movie"],
      "Listening to Music": ["music"],
      Traveling: ["travel"],
      Shopping: ["place"],
      Socializing: ["place", "food"],
      Relaxing: ["music", "place"],
      Exercising: ["place", "music"],
      Reading: ["music"],
      Gaming: ["place"],
    }

    const relevantTypes = new Set<string>()
    activities.forEach((activity) => {
      const types = activityMap[activity] || []
      types.forEach((type) => relevantTypes.add(type))
    })

    filteredRecs = recommendations.filter((rec) => relevantTypes.has(rec.type))
  }

  // Get nearby places
  try {
    const nearbyRestaurants = await searchNearbyPlaces(latitude, longitude, "restaurant")
    const nearbyParks = await searchNearbyPlaces(latitude, longitude, "park")
    const nearbyMalls = await searchNearbyPlaces(latitude, longitude, "mall")
    const nearbyBars = await searchNearbyPlaces(latitude, longitude, "bar")

    filteredRecs.push(
      ...nearbyRestaurants.map((place) => ({
        id: `nearby-${place.id}`,
        type: "place" as const,
        title: place.name,
        description: `${place.type} - ${place.distance}km away`,
        rating: place.rating,
        distance: place.distance,
        image: "/cozy-italian-restaurant.png",
        action: "View on Maps",
        actionUrl: `https://www.google.com/maps/search/${encodeURIComponent(place.name)}`,
      })),
    )

    filteredRecs.push(
      ...nearbyParks.map((place) => ({
        id: `park-${place.id}`,
        type: "place" as const,
        title: place.name,
        description: `${place.type} - ${place.distance}km away`,
        rating: place.rating,
        distance: place.distance,
        image: "/sunny-city-park.png",
        action: "View on Maps",
        actionUrl: `https://www.google.com/maps/search/${encodeURIComponent(place.name)}`,
      })),
    )

    filteredRecs.push(
      ...nearbyMalls.map((place) => ({
        id: `mall-${place.id}`,
        type: "place" as const,
        title: place.name,
        description: `${place.type} - ${place.distance}km away`,
        rating: place.rating,
        distance: place.distance,
        image: "/shopping-mall.jpg",
        action: "View on Maps",
        actionUrl: `https://www.google.com/maps/search/${encodeURIComponent(place.name)}`,
      })),
    )

    filteredRecs.push(
      ...nearbyBars.map((place) => ({
        id: `bar-${place.id}`,
        type: "place" as const,
        title: place.name,
        description: `${place.type} - ${place.distance}km away`,
        rating: place.rating,
        distance: place.distance,
        image: "/bar-brewery.jpg",
        action: "View on Maps",
        actionUrl: `https://www.google.com/maps/search/${encodeURIComponent(place.name)}`,
      })),
    )
  } catch (error) {
    console.error("Error fetching nearby places:", error)
  }

  return filteredRecs
}

export async function getPersonalizedRecommendations(
  mood: string,
  latitude: number,
  longitude: number,
  activities?: string[],
  userProfile?: {
    favoriteFood?: string
    hobbies?: string[]
    relaxationPlaces?: string[]
    favoriteMusic?: string
  },
  mentalHealth?: { anxiety: number; depression: number; insomnia: number },
): Promise<Recommendation[]> {
  const recommendations = await getRecommendations(mood, latitude, longitude, activities, mentalHealth)

  // Personalize with user profile
  if (userProfile) {
    // Enhance food recommendations with user's favorite food
    if (userProfile.favoriteFood) {
      const personalizedFood: Recommendation = {
        id: "personalized-food",
        type: "food",
        title: `Your Favorite: ${userProfile.favoriteFood}`,
        description: `Order your favorite ${userProfile.favoriteFood} from nearby restaurants`,
        link: getSwiggyCuisineLink(userProfile.favoriteFood),
        action: "Order Now",
        actionUrl: getSwiggyCuisineLink(userProfile.favoriteFood),
        image: "/celebration-food.jpg",
      }
      recommendations.unshift(personalizedFood)
    }

    if (userProfile.favoriteMusic) {
      const genreToPlaylist: Record<string, string> = {
        "Hip-Hop": "hip-hop party hits",
        Rap: "rap workout",
        "R&B": "r&b vibes",
        Pop: "pop party",
        Rock: "rock anthems",
        Jazz: "smooth jazz",
        Classical: "classical relaxation",
        Electronic: "electronic beats",
        EDM: "edm party",
        Indie: "indie chill",
        Folk: "folk acoustic",
        Country: "country hits",
        Metal: "metal headbangers",
        "K-Pop": "k-pop party",
        Bollywood: "bollywood hits",
      }
      const playlistQuery = genreToPlaylist[userProfile.favoriteMusic] || userProfile.favoriteMusic
      const personalizedMusic: Recommendation = {
        id: "personalized-music",
        type: "music",
        title: `Your Style: ${userProfile.favoriteMusic}`,
        description: `Explore ${userProfile.favoriteMusic} playlists on Spotify`,
        link: `https://open.spotify.com/search/${encodeURIComponent(playlistQuery)}/playlists`,
        action: "Listen Now",
        actionUrl: `https://open.spotify.com/search/${encodeURIComponent(playlistQuery)}/playlists`,
        image: "/happy-music.jpg",
      }
      recommendations.unshift(personalizedMusic)
    }
  }

  return recommendations
}
