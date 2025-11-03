"use client"

import { useState } from "react"

const MOODS = [
  { id: "happy", label: "Happy", emoji: "😊", color: "bg-yellow-100 hover:bg-yellow-200" },
  { id: "sad", label: "Sad", emoji: "😢", color: "bg-blue-100 hover:bg-blue-200" },
  { id: "stressed", label: "Stressed", emoji: "😰", color: "bg-red-100 hover:bg-red-200" },
  { id: "calm", label: "Calm", emoji: "😌", color: "bg-green-100 hover:bg-green-200" },
  { id: "energetic", label: "Energetic", emoji: "🤩", color: "bg-orange-100 hover:bg-orange-200" },
  { id: "romantic", label: "Romantic", emoji: "😍", color: "bg-pink-100 hover:bg-pink-200" },
  { id: "bored", label: "Bored", emoji: "😑", color: "bg-gray-100 hover:bg-gray-200" },
  { id: "adventurous", label: "Adventurous", emoji: "🚀", color: "bg-purple-100 hover:bg-purple-200" },
]

interface MoodSelectorProps {
  onSelect: (mood: string) => void
}

export function MoodSelector({ onSelect }: MoodSelectorProps) {
  const [selected, setSelected] = useState<string | null>(null)

  const handleSelect = (moodId: string) => {
    setSelected(moodId)
    onSelect(moodId)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">How are you feeling today?</h2>
        <p className="text-foreground/60">Select your current mood to get personalized recommendations</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {MOODS.map((mood) => (
          <button
            key={mood.id}
            onClick={() => handleSelect(mood.id)}
            className={`p-4 rounded-lg transition-all ${mood.color} ${
              selected === mood.id ? "ring-2 ring-primary scale-105" : ""
            }`}
          >
            <div className="text-4xl mb-2">{mood.emoji}</div>
            <div className="text-sm font-medium">{mood.label}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
