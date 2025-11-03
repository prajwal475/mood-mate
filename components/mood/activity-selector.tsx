"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const ACTIVITIES = [
  "Eating",
  "Watching Movies",
  "Listening to Music",
  "Traveling",
  "Shopping",
  "Socializing",
  "Relaxing",
  "Exercising",
  "Reading",
  "Gaming",
]

interface ActivitySelectorProps {
  onActivitiesChange: (activities: string[]) => void
}

export function ActivitySelector({ onActivitiesChange }: ActivitySelectorProps) {
  const [selected, setSelected] = useState<string[]>([])

  const toggleActivity = (activity: string) => {
    const updated = selected.includes(activity) ? selected.filter((a) => a !== activity) : [...selected, activity]
    setSelected(updated)
    onActivitiesChange(updated)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>What would you like to do?</CardTitle>
        <CardDescription>Select activities you're interested in</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {ACTIVITIES.map((activity) => (
            <Button
              key={activity}
              variant={selected.includes(activity) ? "default" : "outline"}
              onClick={() => toggleActivity(activity)}
              className="rounded-full"
            >
              {activity}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
