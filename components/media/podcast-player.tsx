"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Episode {
  id: string
  title: string
  description: string
  duration: number
  url?: string
}

interface PodcastPlayerProps {
  episodes: Episode[]
  podcastName?: string
}

export function PodcastPlayer({ episodes, podcastName = "Podcast" }: PodcastPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  const currentEpisode = episodes[currentIndex]

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
    }
  }, [])

  const handlePlayPause = async () => {
    if (audioRef.current) {
      try {
        if (isPlaying) {
          audioRef.current.pause()
          setIsPlaying(false)
        } else {
          const playPromise = audioRef.current.play()
          if (playPromise !== undefined) {
            await playPromise
            setIsPlaying(true)
          }
        }
      } catch (error: any) {
        if (error.name !== "AbortError") {
          console.error("Playback error:", error)
        }
        setIsPlaying(false)
      }
    }
  }

  const handleNext = () => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setCurrentIndex((prev) => (prev + 1) % episodes.length)
    setCurrentTime(0)
    setIsPlaying(false)
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number.parseFloat(e.target.value)
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  const formatTime = (time: number) => {
    if (!time) return "0:00"
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{podcastName}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentEpisode && (
          <>
            {currentEpisode.url && (
              <audio ref={audioRef} src={currentEpisode.url} onTimeUpdate={handleTimeUpdate} onEnded={handleNext} />
            )}

            <div className="bg-gradient-to-br from-primary/20 to-accent/20 p-6 rounded-lg">
              <p className="text-sm text-foreground/60 mb-2">Episode {currentIndex + 1}</p>
              <h3 className="text-lg font-bold text-foreground mb-2">{currentEpisode.title}</h3>
              <p className="text-sm text-foreground/60 line-clamp-3">{currentEpisode.description}</p>
            </div>

            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max={currentEpisode.duration || 0}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-2 bg-primary/20 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-foreground/60">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(currentEpisode.duration)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handlePlayPause} className="flex-1">
                {isPlaying ? "Pause" : "Play"}
              </Button>
              <Button onClick={handleNext} variant="outline">
                Next Episode
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
