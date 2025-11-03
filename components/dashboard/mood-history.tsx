"use client"

import { useMood } from "@/lib/mood-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export function MoodHistory() {
  const { moodHistory } = useMood()

  const chartData = moodHistory.slice(0, 7).map((mood, index) => ({
    name: `Day ${index + 1}`,
    intensity: mood.intensity,
    mood: mood.mood,
  }))

  const moodCounts = moodHistory.reduce(
    (acc, mood) => {
      acc[mood.mood] = (acc[mood.mood] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const mostFrequentMood = Object.entries(moodCounts).sort(([, a], [, b]) => b - a)[0]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Mood Trends</CardTitle>
          <CardDescription>Your mood intensity over the last 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 10]} />
                <Tooltip />
                <Line type="monotone" dataKey="intensity" stroke="var(--color-primary)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-foreground/60 text-center py-8">No mood history yet</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Mood Statistics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mostFrequentMood && (
            <div>
              <p className="text-sm text-foreground/60">Most Frequent Mood</p>
              <p className="text-2xl font-bold text-primary capitalize">{mostFrequentMood[0]}</p>
              <p className="text-sm text-foreground/60">{mostFrequentMood[1]} times</p>
            </div>
          )}
          <div>
            <p className="text-sm text-foreground/60">Total Entries</p>
            <p className="text-2xl font-bold text-primary">{moodHistory.length}</p>
          </div>
          <div>
            <p className="text-sm text-foreground/60">Average Intensity</p>
            <p className="text-2xl font-bold text-primary">
              {moodHistory.length > 0
                ? (moodHistory.reduce((sum, m) => sum + m.intensity, 0) / moodHistory.length).toFixed(1)
                : "N/A"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
