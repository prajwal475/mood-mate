"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"

export function AccessibilityPanel() {
  const { user } = useAuth()
  const [fontSize, setFontSize] = useState("normal")
  const [highContrast, setHighContrast] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Accessibility Settings</CardTitle>
        <CardDescription>Customize your experience</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Font Size</label>
          <div className="flex gap-2">
            {["small", "normal", "large"].map((size) => (
              <Button
                key={size}
                variant={fontSize === size ? "default" : "outline"}
                onClick={() => setFontSize(size)}
                className="capitalize"
              >
                {size}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">High Contrast</label>
          <Button
            variant={highContrast ? "default" : "outline"}
            onClick={() => setHighContrast(!highContrast)}
            className="w-full"
          >
            {highContrast ? "Enabled" : "Disabled"}
          </Button>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Voice Assistance</label>
          <Button
            variant={voiceEnabled ? "default" : "outline"}
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className="w-full"
          >
            {voiceEnabled ? "Enabled" : "Disabled"}
          </Button>
        </div>

        <div className="text-sm text-foreground/60">
          <p>Language: {user?.language || "English"}</p>
        </div>
      </CardContent>
    </Card>
  )
}
