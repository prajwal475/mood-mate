"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { searchNearbyPlaces } from "@/lib/location-service"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function NearbyPlacesWidget() {
  const { user } = useAuth()
  const [places, setPlaces] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchPlaces = async () => {
      if (!user?.location) return

      try {
        const restaurants = await searchNearbyPlaces(user.location.latitude, user.location.longitude, "restaurant")
        setPlaces(restaurants.slice(0, 3))
      } catch (error) {
        console.error("Error fetching places:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchPlaces()
  }, [user?.location])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nearby Places</CardTitle>
        <CardDescription>Popular spots in {user?.location?.city}</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-foreground/60">Loading...</p>
        ) : places.length > 0 ? (
          <div className="space-y-3">
            {places.map((place) => (
              <div key={place.id} className="flex justify-between items-start p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{place.name}</p>
                  <p className="text-sm text-foreground/60">{place.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-primary">{place.distance}km</p>
                  <p className="text-xs text-foreground/60">{place.rating} ★</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-foreground/60">No places found</p>
        )}
      </CardContent>
    </Card>
  )
}
