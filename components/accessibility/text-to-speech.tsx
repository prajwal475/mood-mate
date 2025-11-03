"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { textToSpeech } from "@/lib/voice-service"

interface TextToSpeechProps {
  text: string
  language?: string
}

export function TextToSpeech({ text, language = "en-IN" }: TextToSpeechProps) {
  const [isSpeaking, setIsSpeaking] = useState(false)

  const handleSpeak = () => {
    setIsSpeaking(true)
    textToSpeech(text, { language })
    setTimeout(() => setIsSpeaking(false), 3000)
  }

  return (
    <Button onClick={handleSpeak} disabled={isSpeaking} size="sm" variant="ghost">
      {isSpeaking ? "Speaking..." : "Listen"}
    </Button>
  )
}
