"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { MoodHistory } from "@/components/dashboard/mood-history"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { NearbyPlacesWidget } from "@/components/dashboard/nearby-places-widget"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function DashboardPage() {
  const { user, logout } = useAuth()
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
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-primary mb-2">Welcome, {user.name}</h1>
            <p className="text-foreground/60">Your personalized mood-based discovery dashboard</p>
          </div>
          <div className="flex gap-2">
            <Link href="/recommendations">
              <Button>Get Recommendations</Button>
            </Link>
            <Button
              variant="outline"
              onClick={() => {
                logout()
                router.push("/")
              }}
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* Location Info */}
        <Card className="mb-8 bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/60">Your Location</p>
                <p className="text-2xl font-bold text-primary">{user.location?.city || "Not set"}</p>
              </div>
              <div>
                <p className="text-sm text-foreground/60">Language</p>
                <p className="text-lg font-semibold text-primary capitalize">{user.language}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Quick Actions</h2>
          <QuickActions />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Mood History */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-foreground mb-4">Your Mood Journey</h2>
            <MoodHistory />
          </div>

          {/* Right Column - Nearby Places */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Explore</h2>
            <NearbyPlacesWidget />
          </div>
        </div>
      </div>
    </main>
  )
}
