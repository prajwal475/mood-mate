"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Song {
  id: string
  title: string
  artist: string
  duration: number
  url?: string
}

interface MusicPlayerProps {
  songs: Song[]
  playlistName?: string
}

export function MusicPlayer({ songs, playlistName = "Playlist" }: MusicPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  const currentSong = songs[currentIndex]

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
    setCurrentIndex((prev) => (prev + 1) % songs.length)
    setCurrentTime(0)
    setIsPlaying(false)
  }

  const handlePrevious = () => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setCurrentIndex((prev) => (prev - 1 + songs.length) % songs.length)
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
        <CardTitle>{playlistName}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentSong && (
          <>
            {currentSong.url && (
              <audio ref={audioRef} src={currentSong.url} onTimeUpdate={handleTimeUpdate} onEnded={handleNext} />
            )}

            <div className="bg-gradient-to-br from-primary/20 to-accent/20 p-6 rounded-lg text-center">
              <p className="text-sm text-foreground/60 mb-2">Now Playing</p>
              <h3 className="text-xl font-bold text-foreground mb-1">{currentSong.title}</h3>
              <p className="text-foreground/60">{currentSong.artist}</p>
            </div>

            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max={currentSong.duration || 0}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-2 bg-primary/20 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-foreground/60">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(currentSong.duration)}</span>
              </div>
            </div>

            <div className="flex gap-2 justify-center">
              <Button onClick={handlePrevious} variant="outline" size="sm">
                Previous
              </Button>
              <Button onClick={handlePlayPause} className="flex-1">
                {isPlaying ? "Pause" : "Play"}
              </Button>
              <Button onClick={handleNext} variant="outline" size="sm">
                Next
              </Button>
            </div>

            <div className="text-sm text-foreground/60">
              <p>
                {currentIndex + 1} of {songs.length}
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
