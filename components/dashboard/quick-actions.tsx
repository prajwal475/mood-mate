"use client"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function QuickActions() {
  const actions = [
    {
      title: "Assess Mood",
      description: "Tell us how you're feeling",
      href: "/mood-assessment",
      color: "bg-primary/10 hover:bg-primary/20",
    },
    {
      title: "View Recommendations",
      description: "Get personalized suggestions",
      href: "/recommendations",
      color: "bg-accent/10 hover:bg-accent/20",
    },
    {
      title: "Nearby Places",
      description: "Explore your area",
      href: "/nearby-places",
      color: "bg-secondary/10 hover:bg-secondary/20",
    },
    {
      title: "Mood History",
      description: "Track your emotions",
      href: "/mood-history",
      color: "bg-green-100/50 hover:bg-green-100",
    },
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      {actions.map((action) => (
        <Link key={action.href} href={action.href}>
          <Card className={`cursor-pointer transition-all ${action.color}`}>
            <CardContent className="pt-6 text-center">
              <h3 className="font-semibold text-foreground mb-1">{action.title}</h3>
              <p className="text-sm text-foreground/60">{action.description}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
