"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useMood } from "@/lib/mood-context"
import { getPersonalizedRecommendations, type Recommendation } from "@/lib/recommendation-engine"
import { RecommendationCard } from "@/components/recommendations/recommendation-card"
import { LanguageSelector } from "@/components/recommendations/language-selector"
import { AccessibilityPanel } from "@/components/accessibility/accessibility-panel"
import { MoodGraph } from "@/components/dashboard/mood-graph"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { translate } from "@/lib/i18n"
import Link from "next/link"

export default function RecommendationsPage() {
  const { user } = useAuth()
  const { currentMood } = useMood()
  const router = useRouter()

  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedType, setSelectedType] = useState<string>("all")
  const [showAccessibility, setShowAccessibility] = useState(false)
  const [showMoodGraph, setShowMoodGraph] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/auth/login")
      return
    }

    if (!currentMood) {
      router.push("/mood-assessment")
      return
    }

    const fetchRecommendations = async () => {
      try {
        const recs = await getPersonalizedRecommendations(
          currentMood.mood,
          user.location?.latitude || 28.7041,
          user.location?.longitude || 77.1025,
          currentMood.activities,
          {
            favoriteFood: user.profile?.favoriteFood,
            hobbies: user.profile?.hobbies,
            relaxationPlaces: user.profile?.relaxationPlaces,
            favoriteMusic: user.profile?.favoriteMusic,
          },
        )
        setRecommendations(recs)
      } catch (error) {
        console.error("Error fetching recommendations:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRecommendations()
  }, [user, currentMood, router])

  const filteredRecommendations =
    selectedType === "all" ? recommendations : recommendations.filter((r) => r.type === selectedType)

  const types = ["all", "food", "movie", "music", "place", "travel"]
  const language = user?.language || "en"

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground">{translate("Loading recommendations...", language)}</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 p-4">
      <div className="max-w-6xl mx-auto py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-primary mb-2">{translate("Your Recommendations", language)}</h1>
            <p className="text-foreground/60">
              {translate("Based on your", language)}{" "}
              <span className="font-semibold capitalize">{currentMood?.mood}</span> {translate("mood in", language)}{" "}
              <span className="font-semibold">{user?.location?.city || translate("your area", language)}</span>
            </p>
            {user?.profile?.favoriteFood && (
              <p className="text-sm text-foreground/50 mt-1">
                {translate("Personalized for", language)} {user.name} • {translate("Favorite", language)}:{" "}
                {user.profile.favoriteFood}
              </p>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            <LanguageSelector />
            <Button onClick={() => setShowAccessibility(!showAccessibility)} variant="outline">
              {translate("Accessibility", language)}
            </Button>
            <Button onClick={() => setShowMoodGraph(!showMoodGraph)} variant="outline">
              {translate("Mood Analytics", language)}
            </Button>
            <Link href="/mood-assessment">
              <Button variant="outline">{translate("Change Mood", language)}</Button>
            </Link>
          </div>
        </div>

        {/* Accessibility Panel */}
        {showAccessibility && (
          <div className="mb-8">
            <AccessibilityPanel />
          </div>
        )}

        {/* Mood History & Analytics Section */}
        <div className="mb-12 p-6 bg-white/50 backdrop-blur rounded-lg border border-primary/10">
          <h2 className="text-2xl font-bold text-primary mb-6">{translate("Your Mood History", language)}</h2>
          <MoodGraph />
        </div>

        {/* Mood Summary */}
        <Card className="mb-8 bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-5 gap-4">
              <div>
                <p className="text-sm text-foreground/60">{translate("Current Mood", language)}</p>
                <p className="text-lg font-semibold text-primary capitalize">{currentMood?.mood}</p>
              </div>
              <div>
                <p className="text-sm text-foreground/60">{translate("Intensity", language)}</p>
                <p className="text-lg font-semibold text-primary">{currentMood?.intensity}/10</p>
              </div>
              <div>
                <p className="text-sm text-foreground/60">{translate("Your Notes", language)}</p>
                <p className="text-lg font-semibold text-primary line-clamp-1">
                  {currentMood?.notes ? currentMood.notes.substring(0, 20) + "..." : "N/A"}
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground/60">{translate("Activities", language)}</p>
                <p className="text-lg font-semibold text-primary">
                  {currentMood?.activities.length || 0} {translate("selected", language)}
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground/60">{translate("Location", language)}</p>
                <p className="text-lg font-semibold text-primary">{user?.location?.city}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommendations Section Header */}
        <h2 className="text-2xl font-bold text-primary mb-6">{translate("Mood-Based Recommendations", language)}</h2>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {types.map((type) => (
            <Button
              key={type}
              variant={selectedType === type ? "default" : "outline"}
              onClick={() => setSelectedType(type)}
              className="capitalize whitespace-nowrap"
            >
              {translate(type === "all" ? "All" : type, language)}
            </Button>
          ))}
        </div>

        {/* Recommendations Grid */}
        {filteredRecommendations.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecommendations.map((rec) => (
              <RecommendationCard key={rec.id} recommendation={rec} language={language} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-foreground/60">{translate("No recommendations found for this filter", language)}</p>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <Link href="/mood-assessment" className="flex-1">
            <Button variant="outline" className="w-full bg-transparent">
              {translate("Reassess Mood", language)}
            </Button>
          </Link>
          <Link href="/mood-history" className="flex-1">
            <Button variant="outline" className="w-full bg-transparent">
              {translate("View Mood History", language)}
            </Button>
          </Link>
          <Link href="/" className="flex-1">
            <Button className="w-full">{translate("Back to Home", language)}</Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
