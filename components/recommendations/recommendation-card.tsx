"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Recommendation } from "@/lib/recommendation-engine"
import Image from "next/image"

interface RecommendationCardProps {
  recommendation: Recommendation
  language?: string
}

export function RecommendationCard({ recommendation, language = "en-IN" }: RecommendationCardProps) {
  const handleAction = () => {
    if (recommendation.actionUrl) {
      window.open(recommendation.actionUrl, "_blank", "noopener,noreferrer")
    } else if (recommendation.link) {
      window.open(recommendation.link, "_blank", "noopener,noreferrer")
    }
  }

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      food: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100",
      movie: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100",
      music: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-100",
      place: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
      travel: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100",
    }
    return colors[type] || "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100"
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
      <div className="relative h-40 bg-gradient-to-br from-primary/20 to-accent/20">
        {recommendation.image && (
          <Image
            src={recommendation.image || "/placeholder.svg"}
            alt={recommendation.title}
            fill
            className="object-cover"
          />
        )}
      </div>
      <CardContent className="pt-4 space-y-3 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground line-clamp-2">{recommendation.title}</h3>
            <p className="text-sm text-foreground/60 line-clamp-2">{recommendation.description}</p>
          </div>
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${getTypeColor(recommendation.type)}`}
          >
            {recommendation.type}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {recommendation.rating && (
              <div className="text-sm">
                <span className="font-semibold text-primary">{recommendation.rating}</span>
                <span className="text-foreground/60"> ★</span>
              </div>
            )}
            {recommendation.distance && (
              <div className="text-sm text-foreground/60">{recommendation.distance}km away</div>
            )}
          </div>
        </div>

        {(recommendation.actionUrl || recommendation.link) && (
          <Button onClick={handleAction} size="sm" className="w-full mt-auto">
            {recommendation.action || "Open"}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
