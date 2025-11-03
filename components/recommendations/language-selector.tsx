"use client"

import { useAuth } from "@/lib/auth-context"
import { LANGUAGES } from "@/lib/i18n"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function LanguageSelector() {
  const { user, updateLanguage } = useAuth()

  const handleLanguageChange = (language: string) => {
    updateLanguage(language)
  }

  return (
    <Select value={user?.language || "en"} onValueChange={handleLanguageChange}>
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(LANGUAGES).map(([code, name]) => (
          <SelectItem key={code} value={code}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
