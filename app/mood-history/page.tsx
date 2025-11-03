"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useMood } from "@/lib/mood-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { MoodGraph } from "@/components/dashboard/mood-graph"

export default function MoodHistoryPage() {
  const { user } = useAuth()
  const { moodHistory } = useMood()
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
            <h1 className="text-4xl font-bold text-primary mb-2">Mood History & Analytics</h1>
            <p className="text-foreground/60">Track your emotional journey with detailed insights</p>
          </div>
          <Link href="/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>

        {/* Mood Graph and Statistics */}
        <div className="mb-8">
          <MoodGraph />
        </div>

        {/* Detailed History */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-primary mb-4">Recent Entries</h2>
          {moodHistory.length > 0 ? (
            <div className="space-y-4">
              {moodHistory.map((mood, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-primary capitalize">{mood.mood}</h3>
                          <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                            Intensity: {mood.intensity}/10
                          </span>
                        </div>
                        {mood.notes && <p className="text-sm text-foreground/70 mb-2 italic">"{mood.notes}"</p>}
                        {mood.activities.length > 0 && (
                          <div className="mb-2">
                            <p className="text-sm text-foreground/60 mb-1">Activities:</p>
                            <div className="flex flex-wrap gap-2">
                              {mood.activities.map((activity) => (
                                <span key={activity} className="text-xs bg-muted px-2 py-1 rounded">
                                  {activity}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="text-right text-sm text-foreground/60">
                        {new Date(mood.timestamp).toLocaleDateString()}
                        <br />
                        {new Date(mood.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-foreground/60 mb-4">No mood entries yet</p>
                <Link href="/mood-assessment">
                  <Button>Start Tracking Your Mood</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </main>
  )
}
