"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { startSpeechRecognition } from "@/lib/voice-service"

interface VoiceInputProps {
  onTranscript: (text: string) => void
  language?: string
}

export function VoiceInput({ onTranscript, language = "en-IN" }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")

  const handleStartListening = async () => {
    setIsListening(true)
    setTranscript("")

    const stop = await startSpeechRecognition((text) => {
      setTranscript(text)
      onTranscript(text)
      setIsListening(false)
    }, language)

    setTimeout(() => {
      stop()
      setIsListening(false)
    }, 10000)
  }

  return (
    <div className="space-y-2">
      <Button
        onClick={handleStartListening}
        disabled={isListening}
        variant={isListening ? "default" : "outline"}
        className="w-full"
      >
        {isListening ? "Listening..." : "Start Voice Input"}
      </Button>
      {transcript && <p className="text-sm text-foreground/70 p-2 bg-muted rounded">{transcript}</p>}
    </div>
  )
}
