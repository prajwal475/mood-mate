export interface FoodProfile {
  comfortFood: string
  favCuisine: string
  cuisinePreferences: Record<string, number>
}

export interface MoodFoodRecommendation {
  cuisine: string
  dishes: string[]
  restaurants: string[]
  reason: string
  healthScore: number
}

// Map moods to comfort food and cuisines
const moodToCuisineMap: Record<string, string[]> = {
  happy: ["Italian", "Indian", "Thai", "Mexican"],
  sad: ["Italian", "Indian", "Comfort Food", "Chinese"],
  stressed: ["Indian", "Thai", "Mediterranean", "Japanese"],
  calm: ["Mediterranean", "Japanese", "Thai", "Indian"],
  energetic: ["Mexican", "Indian", "Thai", "Italian"],
  romantic: ["Italian", "French", "Spanish", "Indian"],
  bored: ["Thai", "Mexican", "Korean", "Vietnamese"],
  adventurous: ["Korean", "Vietnamese", "Thai", "Indian"],
}

// Mood-specific comfort foods
const moodComfortFoods: Record<string, string[]> = {
  happy: ["Pizza", "Biryani", "Pasta", "Tacos"],
  sad: ["Ice Cream", "Chocolate", "Comfort Curry", "Soup"],
  stressed: ["Samosas", "Dumplings", "Noodles", "Bread"],
  calm: ["Salad", "Grilled Fish", "Steamed Vegetables", "Rice Bowl"],
  energetic: ["Spicy Curry", "Tacos", "Stir Fry", "Biryani"],
  romantic: ["Pasta", "Steak", "Seafood", "Chocolate Dessert"],
  bored: ["Street Food", "Fusion Dishes", "Sushi", "Tacos"],
  adventurous: ["Exotic Curries", "Street Food", "Fusion", "Spicy Dishes"],
}

// Dish recommendations by cuisine
const cuisineDishes: Record<string, string[]> = {
  Italian: ["Pasta Carbonara", "Risotto", "Lasagna", "Tiramisu"],
  Indian: ["Butter Chicken", "Biryani", "Samosas", "Paneer Tikka"],
  Thai: ["Pad Thai", "Green Curry", "Tom Yum Soup", "Mango Sticky Rice"],
  Mexican: ["Tacos", "Enchiladas", "Guacamole", "Churros"],
  Chinese: ["Fried Rice", "Dumplings", "Noodles", "Sweet & Sour"],
  Japanese: ["Sushi", "Ramen", "Tempura", "Miso Soup"],
  Mediterranean: ["Falafel", "Hummus", "Grilled Fish", "Greek Salad"],
  Korean: ["Bibimbap", "Korean BBQ", "Kimchi", "Tteokbokki"],
  Vietnamese: ["Pho", "Spring Rolls", "Banh Mi", "Bun Cha"],
  French: ["Coq au Vin", "Beef Bourguignon", "Crème Brûlée", "Escargot"],
  Spanish: ["Paella", "Tapas", "Gazpacho", "Churros"],
  "Comfort Food": ["Mac & Cheese", "Fried Chicken", "Mashed Potatoes", "Gravy"],
}

// Popular restaurants by cuisine in India
const restaurantsByType: Record<string, string[]> = {
  Italian: ["Olive Garden", "Vapiano", "Mainland China", "Ristorante"],
  Indian: ["Dhaba", "Curry House", "Tandoor", "Spice Route"],
  Thai: ["Thai Express", "Bangkok Kitchen", "Pad Thai House", "Thai Orchid"],
  Mexican: ["Taco Bell", "Chipotle", "Qdoba", "El Paso"],
  Chinese: ["Chow Mein House", "Dragon Wok", "Golden Dragon", "Peking"],
  Japanese: ["Sushi Bar", "Ramen House", "Tokyo Kitchen", "Sakura"],
  Mediterranean: ["Olive & Basil", "Mediterranean Grill", "Falafel House", "Greek Taverna"],
  Korean: ["Korean BBQ", "Seoul Kitchen", "Kimchi House", "Korean Grill"],
  Vietnamese: ["Pho House", "Saigon Kitchen", "Vietnam Express", "Hanoi Street"],
  French: ["Le Petit Bistro", "Café de France", "French Brasserie", "Maison"],
  Spanish: ["Paella House", "Spanish Tapas", "Barcelona Kitchen", "Iberia"],
  "Comfort Food": ["Burger King", "McDonald's", "KFC", "Dominos"],
}

export function getFoodRecommendationsByMood(mood: string): MoodFoodRecommendation[] {
  const cuisines = moodToCuisineMap[mood.toLowerCase()] || moodToCuisineMap["happy"]
  const comfortFoods = moodComfortFoods[mood.toLowerCase()] || []

  const recommendations: MoodFoodRecommendation[] = cuisines.map((cuisine) => ({
    cuisine,
    dishes: cuisineDishes[cuisine] || [],
    restaurants: restaurantsByType[cuisine] || [],
    reason: getMoodFoodReason(mood, cuisine),
    healthScore: getHealthScore(cuisine),
  }))

  return recommendations
}

function getMoodFoodReason(mood: string, cuisine: string): string {
  const reasons: Record<string, Record<string, string>> = {
    happy: {
      Italian: "Celebrate with delicious Italian pasta and wine",
      Indian: "Enjoy vibrant Indian flavors to match your joy",
      Thai: "Spicy Thai dishes to amplify your happiness",
      Mexican: "Festive Mexican food for celebration",
    },
    sad: {
      Italian: "Comfort in creamy Italian dishes",
      Indian: "Warm Indian curries for emotional comfort",
      "Comfort Food": "Classic comfort food to lift your spirits",
      Chinese: "Soothing Chinese noodles and soup",
    },
    stressed: {
      Indian: "Calming Indian spices to ease stress",
      Thai: "Soothing Thai curry for relaxation",
      Mediterranean: "Light Mediterranean for stress relief",
      Japanese: "Peaceful Japanese cuisine for calm",
    },
    calm: {
      Mediterranean: "Light and peaceful Mediterranean cuisine",
      Japanese: "Serene Japanese for tranquility",
      Thai: "Gentle Thai for relaxation",
      Indian: "Mild Indian for peace",
    },
    energetic: {
      Mexican: "Energetic Mexican spices to fuel you",
      Indian: "Spicy Indian to keep you pumped",
      Thai: "Fiery Thai for energy",
      Italian: "Rich Italian for power",
    },
    romantic: {
      Italian: "Romantic Italian dinner for two",
      French: "Elegant French cuisine for romance",
      Spanish: "Passionate Spanish tapas",
      Indian: "Intimate Indian dinner",
    },
    bored: {
      Thai: "Exciting Thai flavors to spark interest",
      Mexican: "Fun Mexican street food",
      Korean: "Trendy Korean BBQ experience",
      Vietnamese: "Adventurous Vietnamese cuisine",
    },
    adventurous: {
      Korean: "Bold Korean BBQ adventure",
      Vietnamese: "Exotic Vietnamese exploration",
      Thai: "Thrilling Thai spices",
      Indian: "Adventurous Indian regional cuisines",
    },
  }
  return reasons[mood.toLowerCase()]?.[cuisine] || `${cuisine} cuisine for your ${mood} mood`
}

function getHealthScore(cuisine: string): number {
  const healthScores: Record<string, number> = {
    Mediterranean: 9,
    Japanese: 8,
    Thai: 7,
    Indian: 7,
    Vietnamese: 8,
    Korean: 6,
    Chinese: 5,
    Italian: 5,
    Mexican: 5,
    French: 4,
    Spanish: 6,
    "Comfort Food": 2,
  }
  return healthScores[cuisine] || 5
}

export function getComfortFoodsByMood(mood: string): string[] {
  return moodComfortFoods[mood.toLowerCase()] || moodComfortFoods["happy"]
}
