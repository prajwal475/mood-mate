"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { MusicPlayer } from "@/components/media/music-player"
import { PodcastPlayer } from "@/components/media/podcast-player"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const SAMPLE_PLAYLISTS = {
  happy: [
    { id: "1", title: "Good as Hell", artist: "Lizzo", duration: 180 },
    { id: "2", title: "Walking on Sunshine", artist: "Katrina & The Waves", duration: 210 },
    { id: "3", title: "Don't Stop Me Now", artist: "Queen", duration: 200 },
  ],
  calm: [
    { id: "4", title: "Weightless", artist: "Marconi Union", duration: 480 },
    { id: "5", title: "Clair de Lune", artist: "Claude Debussy", duration: 300 },
    { id: "6", title: "Peaceful Piano", artist: "Various Artists", duration: 600 },
  ],
  energetic: [
    { id: "7", title: "Blinding Lights", artist: "The Weeknd", duration: 200 },
    { id: "8", title: "Levitating", artist: "Dua Lipa", duration: 203 },
    { id: "9", title: "Shut Up and Dance", artist: "Walk the Moon", duration: 210 },
  ],
}

const SAMPLE_PODCASTS = {
  motivation: [
    {
      id: "p1",
      title: "The Power of Positive Thinking",
      description: "Learn how to transform your mindset and achieve your goals",
      duration: 1800,
    },
    {
      id: "p2",
      title: "Daily Motivation for Success",
      description: "Start your day with inspiring stories and insights",
      duration: 1200,
    },
    {
      id: "p3",
      title: "Mental Health Matters",
      description: "Expert tips for maintaining emotional wellness",
      duration: 1500,
    },
  ],
  wellness: [
    {
      id: "p4",
      title: "Mindfulness Meditation",
      description: "Guided meditation for stress relief",
      duration: 1200,
    },
    {
      id: "p5",
      title: "Sleep Better Tonight",
      description: "Relaxation techniques for better sleep",
      duration: 900,
    },
  ],
}

export default function MediaPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/auth/login")
    }
  }, [user, router])

  if (!user) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 p-4">
      <div className="max-w-6xl mx-auto py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-primary mb-2">Music & Podcasts</h1>
            <p className="text-foreground/60">Discover content for every mood</p>
          </div>
          <Link href="/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>

        {/* Music Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Mood-Based Playlists</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(SAMPLE_PLAYLISTS).map(([mood, songs]) => (
              <MusicPlayer
                key={mood}
                songs={songs}
                playlistName={`${mood.charAt(0).toUpperCase() + mood.slice(1)} Vibes`}
              />
            ))}
          </div>
        </div>

        {/* Podcasts Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Motivational Podcasts</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(SAMPLE_PODCASTS).map(([category, episodes]) => (
              <PodcastPlayer
                key={category}
                episodes={episodes}
                podcastName={`${category.charAt(0).toUpperCase() + category.slice(1)} Podcast`}
              />
            ))}
          </div>
        </div>

        {/* Info Card */}
        <Card className="mt-12 bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-foreground mb-2">Spotify Integration</h3>
            <p className="text-foreground/60 mb-4">
              Connect your Spotify account to access your personal playlists and recommendations based on your mood.
            </p>
            <Button>Connect Spotify</Button>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
