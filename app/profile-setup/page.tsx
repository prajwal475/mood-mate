"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function ProfileSetupPage() {
  const { user, updateProfile } = useAuth()
  const router = useRouter()

  const [formData, setFormData] = useState({
    age: "",
    favoriteFood: "",
    hobbies: [] as string[],
    relaxationPlaces: [] as string[],
    favoriteMusic: "",
    generalMood: "",
    checkInFrequency: "daily" as "daily" | "weekly",
  })

  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/auth/login")
    }
  }, [user, router])

  const hobbyOptions = ["Reading", "Gaming", "Sports", "Art", "Music", "Cooking", "Traveling", "Meditation"]
  const relaxationOptions = ["Parks", "Cafes", "Beaches", "Mountains", "Home", "Library", "Gym", "Spa"]
  const moodOptions = ["Calm", "Stressed", "Energetic", "Thoughtful", "Happy", "Anxious"]

  const handleHobbyToggle = (hobby: string) => {
    setFormData((prev) => ({
      ...prev,
      hobbies: prev.hobbies.includes(hobby) ? prev.hobbies.filter((h) => h !== hobby) : [...prev.hobbies, hobby],
    }))
  }

  const handleRelaxationToggle = (place: string) => {
    setFormData((prev) => ({
      ...prev,
      relaxationPlaces: prev.relaxationPlaces.includes(place)
        ? prev.relaxationPlaces.filter((p) => p !== place)
        : [...prev.relaxationPlaces, place],
    }))
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      updateProfile({
        age: Number.parseInt(formData.age),
        favoriteFood: formData.favoriteFood,
        hobbies: formData.hobbies,
        relaxationPlaces: formData.relaxationPlaces,
        favoriteMusic: formData.favoriteMusic,
        generalMood: formData.generalMood,
        checkInFrequency: formData.checkInFrequency,
      })
      router.push("/mood-assessment")
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 p-4">
      <div className="max-w-2xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Welcome to MoodMate!</h1>
          <p className="text-foreground/60">Let's personalize your experience with a few quick questions</p>
        </div>

        <div className="space-y-6">
          {/* Age */}
          <Card>
            <CardContent className="pt-6">
              <label className="text-sm font-medium block mb-2">How old are you?</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                placeholder="Enter your age"
                className="w-full p-3 border border-border rounded-lg bg-background text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </CardContent>
          </Card>

          {/* Favorite Food */}
          <Card>
            <CardContent className="pt-6">
              <label className="text-sm font-medium block mb-2">
                What's your favorite type of food that makes you feel good?
              </label>
              <input
                type="text"
                value={formData.favoriteFood}
                onChange={(e) => setFormData({ ...formData, favoriteFood: e.target.value })}
                placeholder="e.g., Biryani, Pizza, Dosa..."
                className="w-full p-3 border border-border rounded-lg bg-background text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </CardContent>
          </Card>

          {/* Hobbies */}
          <Card>
            <CardContent className="pt-6">
              <label className="text-sm font-medium block mb-3">What are your go-to hobbies for a mood boost?</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {hobbyOptions.map((hobby) => (
                  <button
                    key={hobby}
                    onClick={() => handleHobbyToggle(hobby)}
                    className={`p-2 rounded-lg border-2 transition-all text-sm font-medium ${
                      formData.hobbies.includes(hobby)
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {hobby}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Relaxation Places */}
          <Card>
            <CardContent className="pt-6">
              <label className="text-sm font-medium block mb-3">Your favorite places to relax or feel calm?</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {relaxationOptions.map((place) => (
                  <button
                    key={place}
                    onClick={() => handleRelaxationToggle(place)}
                    className={`p-2 rounded-lg border-2 transition-all text-sm font-medium ${
                      formData.relaxationPlaces.includes(place)
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {place}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Favorite Music */}
          <Card>
            <CardContent className="pt-6">
              <label className="text-sm font-medium block mb-2">What kind of music or artists do you enjoy?</label>
              <input
                type="text"
                value={formData.favoriteMusic}
                onChange={(e) => setFormData({ ...formData, favoriteMusic: e.target.value })}
                placeholder="e.g., Bollywood, Classical, Hip-hop..."
                className="w-full p-3 border border-border rounded-lg bg-background text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </CardContent>
          </Card>

          {/* General Mood */}
          <Card>
            <CardContent className="pt-6">
              <label className="text-sm font-medium block mb-3">
                How would you describe your general mood most days?
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {moodOptions.map((mood) => (
                  <button
                    key={mood}
                    onClick={() => setFormData({ ...formData, generalMood: mood })}
                    className={`p-2 rounded-lg border-2 transition-all text-sm font-medium ${
                      formData.generalMood === mood
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {mood}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Check-in Frequency */}
          <Card>
            <CardContent className="pt-6">
              <label className="text-sm font-medium block mb-3">Would you like daily or weekly mood check-ins?</label>
              <div className="grid grid-cols-2 gap-3">
                {["daily", "weekly"].map((freq) => (
                  <button
                    key={freq}
                    onClick={() => setFormData({ ...formData, checkInFrequency: freq as "daily" | "weekly" })}
                    className={`p-3 rounded-lg border-2 transition-all font-medium capitalize ${
                      formData.checkInFrequency === freq
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button onClick={handleSubmit} disabled={isLoading} className="w-full h-12 text-lg">
            {isLoading ? "Setting up..." : "Continue to Mood Assessment"}
          </Button>
        </div>
      </div>
    </main>
  )
}
