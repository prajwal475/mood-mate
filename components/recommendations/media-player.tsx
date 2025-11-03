"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface MediaPlayerProps {
  title: string
  type: "audio" | "video"
  src?: string
}

export function MediaPlayer({ title, type, src }: MediaPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const mediaRef = useRef<HTMLAudioElement | HTMLVideoElement>(null)

  useEffect(() => {
    return () => {
      if (mediaRef.current) {
        mediaRef.current.pause()
        mediaRef.current.currentTime = 0
      }
    }
  }, [])

  const handlePlayPause = async () => {
    if (mediaRef.current) {
      try {
        if (isPlaying) {
          mediaRef.current.pause()
          setIsPlaying(false)
        } else {
          const playPromise = mediaRef.current.play()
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

  const handleTimeUpdate = () => {
    if (mediaRef.current) {
      setCurrentTime(mediaRef.current.currentTime)
      setDuration(mediaRef.current.duration)
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number.parseFloat(e.target.value)
    if (mediaRef.current) {
      mediaRef.current.currentTime = time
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
      <CardContent className="pt-6 space-y-4">
        <h3 className="font-semibold">{title}</h3>

        {type === "audio" && src && (
          <audio ref={mediaRef as React.RefObject<HTMLAudioElement>} onTimeUpdate={handleTimeUpdate}>
            <source src={src} type="audio/mpeg" />
          </audio>
        )}

        {type === "video" && src && (
          <video
            ref={mediaRef as React.RefObject<HTMLVideoElement>}
            onTimeUpdate={handleTimeUpdate}
            className="w-full rounded-lg bg-black"
            controls
          >
            <source src={src} type="video/mp4" />
          </video>
        )}

        <div className="space-y-2">
          <div className="flex gap-2">
            <Button onClick={handlePlayPause} className="flex-1">
              {isPlaying ? "Pause" : "Play"}
            </Button>
          </div>

          {!src && (
            <div className="text-sm text-foreground/60 text-center p-4 bg-muted rounded">
              Media source not available. Click to open in external player.
            </div>
          )}

          {src && (
            <>
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-2 bg-primary/20 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-foreground/60">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
