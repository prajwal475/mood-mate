"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function Home() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      if (!user.profile || !user.profile.age) {
        router.push("/profile-setup")
      } else {
        router.push("/mood-assessment")
      }
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-primary">MoodMate</h1>
          <p className="text-xl text-foreground/80">Discover Your Perfect Mood Match</p>
          <p className="text-foreground/60">Find events, food, music, and places tailored to your mood and location</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">Mood-Based Discovery</h3>
              <p className="text-sm text-foreground/70 mb-4">
                Tell us how you feel and get personalized recommendations
              </p>
              <Link href="/auth/login">
                <Button className="w-full">Sign In</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">New to MoodMate?</h3>
              <p className="text-sm text-foreground/70 mb-4">Create an account and start exploring</p>
              <Link href="/auth/signup">
                <Button variant="outline" className="w-full bg-transparent">
                  Create Account
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-3">Features</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>✓ Location-based recommendations</li>
              <li>✓ Food delivery integration (Swiggy, Zomato)</li>
              <li>✓ Movies & events (BookMyShow)</li>
              <li>✓ Nearby places & travel suggestions</li>
              <li>✓ Music & podcasts (Spotify)</li>
              <li>✓ Multi-language support</li>
              <li>✓ Voice assistance & accessibility</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
