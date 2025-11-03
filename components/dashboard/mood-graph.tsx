"use client"

import { useMood } from "@/lib/mood-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export function MoodGraph() {
  const { moodHistory } = useMood()

  if (moodHistory.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center">
          <p className="text-foreground/60">No mood data available yet. Start tracking your mood to see analytics.</p>
        </CardContent>
      </Card>
    )
  }

  // Prepare data for the last 7 days
  const last7Days = moodHistory.slice(0, 7).reverse()
  const moodTrendData = last7Days.map((mood, index) => ({
    date: new Date(mood.timestamp).toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
    intensity: mood.intensity,
    mood: mood.mood,
  }))

  // Calculate mood distribution
  const moodCounts: Record<string, number> = {}
  moodHistory.forEach((mood) => {
    moodCounts[mood.mood] = (moodCounts[mood.mood] || 0) + 1
  })

  // Calculate statistics
  const avgIntensity = (moodHistory.reduce((sum, mood) => sum + mood.intensity, 0) / moodHistory.length).toFixed(1)
  const mostFrequentMood = Object.entries(moodCounts).sort(([, a], [, b]) => b - a)[0]?.[0] || "N/A"

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-foreground/60">Total Check-ins</p>
            <p className="text-3xl font-bold text-primary">{moodHistory.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-foreground/60">Average Intensity</p>
            <p className="text-3xl font-bold text-primary">{avgIntensity}/10</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-foreground/60">Most Frequent Mood</p>
            <p className="text-3xl font-bold text-primary capitalize">{mostFrequentMood}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-foreground/60">Last Check-in</p>
            <p className="text-lg font-bold text-primary">
              {new Date(moodHistory[0].timestamp).toLocaleDateString("en-IN")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Mood Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Mood Intensity Trend (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={moodTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="intensity" stroke="#3b82f6" name="Intensity Level" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
