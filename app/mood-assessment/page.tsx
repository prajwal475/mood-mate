"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useMood } from "@/lib/mood-context"
import { getCurrentLocation } from "@/lib/location-service"
import { MoodSelector } from "@/components/mood/mood-selector"
import { IntensitySlider } from "@/components/mood/intensity-slider"
import { ActivitySelector } from "@/components/mood/activity-selector"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MoodTextInput } from "@/components/mood/mood-text-input"

export default function MoodAssessmentPage() {
  const { user, updateLocation } = useAuth()
  const { setMood } = useMood()
  const router = useRouter()

  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [intensity, setIntensity] = useState(5)
  const [activities, setActivities] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [locationStatus, setLocationStatus] = useState("Requesting location...")
  const [moodNotes, setMoodNotes] = useState("")
  const [showMoodSelector, setShowMoodSelector] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/auth/login")
      return
    }

    getCurrentLocation()
      .then((location) => {
        updateLocation({
          latitude: location.latitude,
          longitude: location.longitude,
          city: location.city,
        })
        setLocationStatus(`Location: ${location.city}`)
      })
      .catch((error) => {
        console.error("Location error:", error)
        setLocationStatus("Location access denied - using default")
      })
  }, [user, router, updateLocation])

  const analyzeMoodFromText = (text: string) => {
    const lowerText = text.toLowerCase()
    const moodKeywords: Record<string, string[]> = {
      happy: ["happy", "joyful", "excited", "great", "wonderful", "amazing", "fantastic", "delighted"],
      sad: ["sad", "down", "depressed", "unhappy", "miserable", "blue", "gloomy", "upset"],
      stressed: ["stressed", "anxious", "worried", "tense", "overwhelmed", "pressure", "nervous"],
      calm: ["calm", "peaceful", "relaxed", "serene", "tranquil", "composed", "chill"],
      energetic: ["energetic", "active", "pumped", "motivated", "enthusiastic", "vibrant", "lively"],
      romantic: ["romantic", "love", "affectionate", "warm", "tender", "passionate"],
      bored: ["bored", "dull", "uninterested", "monotonous", "tedious", "restless"],
      adventurous: ["adventurous", "excited", "thrilled", "daring", "bold", "courageous"],
    }

    for (const [mood, keywords] of Object.entries(moodKeywords)) {
      if (keywords.some((keyword) => lowerText.includes(keyword))) {
        return mood
      }
    }

    return "calm" // default mood
  }

  const handleTextInput = (text: string) => {
    setMoodNotes(text)
    const detectedMood = analyzeMoodFromText(text)
    setSelectedMood(detectedMood)
    setShowMoodSelector(true)
  }

  const handleSubmit = async () => {
    if (!selectedMood) {
      alert("Please describe your mood or select one")
      return
    }

    setIsLoading(true)
    try {
      setMood({
        mood: selectedMood,
        intensity,
        activities,
        notes: moodNotes,
        reason: "",
        positiveThought: "",
        moodColor: "",
        timestamp: new Date(),
      })
      router.push("/recommendations")
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">How are you feeling today?</h1>
          <p className="text-foreground/60">{locationStatus}</p>
        </div>

        <div className="space-y-6">
          {/* Text Input for Mood */}
          <MoodTextInput onSubmit={handleTextInput} isLoading={isLoading} />

          {/* Mood Selection (shown after text input) */}
          {showMoodSelector && (
            <>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-sm text-foreground/60 mb-3">
                    Detected mood: <span className="font-semibold capitalize text-primary">{selectedMood}</span>
                  </p>
                  <p className="text-sm text-foreground/60 mb-4">Or select a different mood:</p>
                  <MoodSelector onSelect={setSelectedMood} />
                </CardContent>
              </Card>

              {/* Intensity */}
              <IntensitySlider onIntensityChange={setIntensity} />

              {/* Activities */}
              <ActivitySelector onActivitiesChange={setActivities} />

              <Button onClick={handleSubmit} disabled={isLoading} className="w-full h-12 text-lg">
                {isLoading ? "Getting Recommendations..." : "Get Personalized Recommendations"}
              </Button>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
