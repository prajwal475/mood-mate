"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface IntensitySliderProps {
  onIntensityChange: (intensity: number) => void
}

export function IntensitySlider({ onIntensityChange }: IntensitySliderProps) {
  const [intensity, setIntensity] = useState(5)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(e.target.value)
    setIntensity(value)
    onIntensityChange(value)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Intensity Level</CardTitle>
        <CardDescription>How intense is this feeling?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <input
          type="range"
          min="1"
          max="10"
          value={intensity}
          onChange={handleChange}
          className="w-full h-2 bg-primary/20 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-sm text-foreground/60">
          <span>Mild</span>
          <span className="font-semibold text-primary">{intensity}/10</span>
          <span>Intense</span>
        </div>
      </CardContent>
    </Card>
  )
}
