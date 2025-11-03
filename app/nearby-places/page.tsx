"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { searchNearbyPlaces } from "@/lib/location-service"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

type PlaceType = "restaurant" | "park" | "mall" | "movie" | "bar"

export default function NearbyPlacesPage() {
  const { user } = useAuth()
  const router = useRouter()

  const [selectedType, setSelectedType] = useState<PlaceType>("restaurant")
  const [places, setPlaces] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push("/auth/login")
      return
    }

    const fetchPlaces = async () => {
      try {
        const results = await searchNearbyPlaces(
          user.location?.latitude || 28.7041,
          user.location?.longitude || 77.1025,
          selectedType,
        )
        setPlaces(results)
      } catch (error) {
        console.error("Error fetching places:", error)
      } finally {
        setIsLoading(false)
      }
    }

    setIsLoading(true)
    fetchPlaces()
  }, [user, selectedType, router])

  const placeTypes: { type: PlaceType; label: string }[] = [
    { type: "restaurant", label: "Restaurants" },
    { type: "park", label: "Parks" },
    { type: "mall", label: "Malls" },
    { type: "movie", label: "Movies" },
    { type: "bar", label: "Bars & Breweries" },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 p-4">
      <div className="max-w-6xl mx-auto py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-primary mb-2">Nearby Places</h1>
            <p className="text-foreground/60">Explore attractions in {user?.location?.city}</p>
          </div>
          <Link href="/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>

        {/* Type Filter */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {placeTypes.map(({ type, label }) => (
            <Button
              key={type}
              variant={selectedType === type ? "default" : "outline"}
              onClick={() => setSelectedType(type)}
              className="whitespace-nowrap"
            >
              {label}
            </Button>
          ))}
        </div>

        {/* Places Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-foreground">Loading places...</p>
          </div>
        ) : places.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {places.map((place) => (
              <Card key={place.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="line-clamp-2">{place.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-foreground/60">{place.type}</p>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-foreground/60">Distance</p>
                      <p className="font-semibold text-primary">{place.distance}km</p>
                    </div>
                    <div>
                      <p className="text-sm text-foreground/60">Rating</p>
                      <p className="font-semibold text-primary">{place.rating} ★</p>
                    </div>
                  </div>
                  <Button className="w-full">View on Map</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-foreground/60">No places found for this category</p>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  )
}
