export interface LocationData {
  latitude: number
  longitude: number
  city: string
  state: string
  country: string
}

export async function getCurrentLocation(): Promise<LocationData> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation not supported"))
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        try {
          // Reverse geocoding using OpenStreetMap Nominatim API
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          )
          const data = await response.json()

          resolve({
            latitude,
            longitude,
            city: data.address?.city || data.address?.town || "Unknown",
            state: data.address?.state || "Unknown",
            country: data.address?.country || "India",
          })
        } catch (error) {
          resolve({
            latitude,
            longitude,
            city: "Unknown",
            state: "Unknown",
            country: "India",
          })
        }
      },
      (error) => {
        reject(error)
      },
    )
  })
}

export async function searchNearbyPlaces(
  latitude: number,
  longitude: number,
  type: "restaurant" | "park" | "mall" | "movie" | "bar",
): Promise<any[]> {
  // Mock data for nearby places
  const mockPlaces = {
    restaurant: [
      { id: 1, name: "Taj Mahal Restaurant", type: "Fine Dining", distance: 2.5, rating: 4.8 },
      { id: 2, name: "Street Food Corner", type: "Casual", distance: 1.2, rating: 4.5 },
      { id: 3, name: "Spice Garden", type: "Indian", distance: 3.1, rating: 4.6 },
    ],
    park: [
      { id: 1, name: "Central Park", type: "Public Park", distance: 1.5, rating: 4.7 },
      { id: 2, name: "Botanical Garden", type: "Nature", distance: 4.2, rating: 4.9 },
      { id: 3, name: "Riverside Walk", type: "Scenic", distance: 2.8, rating: 4.6 },
    ],
    mall: [
      { id: 1, name: "Grand Mall", type: "Shopping", distance: 3.5, rating: 4.4 },
      { id: 2, name: "City Center", type: "Shopping", distance: 2.1, rating: 4.5 },
    ],
    movie: [
      { id: 1, name: "PVR Cinemas", type: "Multiplex", distance: 2.0, rating: 4.6 },
      { id: 2, name: "IMAX Theater", type: "Premium", distance: 3.5, rating: 4.8 },
    ],
    bar: [
      { id: 1, name: "Rooftop Lounge", type: "Bar", distance: 2.5, rating: 4.7 },
      { id: 2, name: "Craft Brewery", type: "Brewery", distance: 3.2, rating: 4.6 },
    ],
  }

  return mockPlaces[type] || []
}
