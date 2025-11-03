"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Mic, MicOff } from "lucide-react"
import { startSpeechRecognition } from "@/lib/voice-service"

interface MoodTextInputProps {
  onSubmit: (text: string) => void
  isLoading?: boolean
}

export function MoodTextInput({ onSubmit, isLoading = false }: MoodTextInputProps) {
  const [text, setText] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [stopListening, setStopListening] = useState<(() => void) | null>(null)

  const handleVoiceInput = async () => {
    if (isListening) {
      if (stopListening) {
        stopListening()
      }
      setIsListening(false)
      return
    }

    setIsListening(true)
    const stop = await startSpeechRecognition((transcript) => {
      setText(transcript)
      setIsListening(false)
    }, "en-IN")

    setStopListening(() => stop)
  }

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text)
    }
  }

  return (
    <Card className="border-2 border-primary/50">
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Describe how you're feeling in your own words
            </label>
            <Textarea
              placeholder="E.g., 'I'm feeling stressed about work but excited about the weekend' or 'I'm calm and peaceful today'"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-24 resize-none"
              disabled={isLoading}
            />
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleVoiceInput}
              variant={isListening ? "destructive" : "outline"}
              className="flex items-center gap-2"
              disabled={isLoading}
            >
              {isListening ? (
                <>
                  <MicOff className="w-4 h-4" />
                  Stop Listening
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  Use Voice Input
                </>
              )}
            </Button>
            <Button onClick={handleSubmit} disabled={!text.trim() || isLoading} className="flex-1">
              Analyze Mood
            </Button>
          </div>

          <p className="text-xs text-foreground/50">
            💡 Tip: Use voice input to describe your mood naturally, or type your feelings in the text box above.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
