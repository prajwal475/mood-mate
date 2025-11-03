export interface VoiceOptions {
  language: string
  rate?: number
  pitch?: number
}

export async function startSpeechRecognition(
  onResult: (text: string) => void,
  language = "en-IN",
): Promise<() => void> {
  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

  if (!SpeechRecognition) {
    console.error("Speech Recognition not supported")
    return () => {}
  }

  const recognition = new SpeechRecognition()
  recognition.language = language
  recognition.continuous = false
  recognition.interimResults = true

  recognition.onresult = (event: any) => {
    let interimTranscript = ""
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript
      if (event.results[i].isFinal) {
        onResult(transcript)
      } else {
        interimTranscript += transcript
      }
    }
  }

  recognition.onerror = (event: any) => {
    console.error("Speech recognition error:", event.error)
  }

  recognition.start()

  return () => recognition.stop()
}

export function textToSpeech(text: string, options: VoiceOptions = { language: "en-IN" }): void {
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = options.language
  utterance.rate = options.rate || 1
  utterance.pitch = options.pitch || 1

  window.speechSynthesis.speak(utterance)
}
