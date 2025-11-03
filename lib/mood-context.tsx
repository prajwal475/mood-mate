"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface MoodData {
  mood: string
  intensity: number
  activities: string[]
  notes: string
  reason?: string
  positiveThought?: string
  moodColor?: string
  timestamp: Date
}

interface MoodContextType {
  currentMood: MoodData | null
  setMood: (mood: MoodData) => void
  moodHistory: MoodData[]
}

const MoodContext = createContext<MoodContextType | undefined>(undefined)

export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [currentMood, setCurrentMood] = useState<MoodData | null>(null)
  const [moodHistory, setMoodHistory] = useState<MoodData[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Load mood data from localStorage on mount
  useEffect(() => {
    const savedMoodHistory = localStorage.getItem("moodHistory")
    if (savedMoodHistory) {
      try {
        const parsed = JSON.parse(savedMoodHistory)
        // Convert timestamp strings back to Date objects
        const moodData = parsed.map((mood: any) => ({
          ...mood,
          timestamp: new Date(mood.timestamp),
        }))
        setMoodHistory(moodData)
      } catch (error) {
        console.error("[v0] Error loading mood history:", error)
      }
    }
    setIsHydrated(true)
  }, [])

  const setMood = (mood: MoodData) => {
    const newMood = {
      ...mood,
      timestamp: new Date(mood.timestamp),
    }
    setCurrentMood(newMood)
    const updatedHistory = [newMood, ...moodHistory]

    // Keep only last 7 days of data
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    const filteredHistory = updatedHistory.filter((m) => new Date(m.timestamp) >= sevenDaysAgo)

    setMoodHistory(filteredHistory)

    localStorage.setItem("moodHistory", JSON.stringify(filteredHistory))
  }

  return (
    <MoodContext.Provider value={{ currentMood, setMood, moodHistory: isHydrated ? moodHistory : [] }}>
      {children}
    </MoodContext.Provider>
  )
}

export function useMood() {
  const context = useContext(MoodContext)
  if (context === undefined) {
    throw new Error("useMood must be used within MoodProvider")
  }
  return context
}
