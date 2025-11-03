"use client"

interface MoodReasonSelectorProps {
  onSelect: (reason: string) => void
  selectedReason?: string
}

const reasons = [
  { id: "work", label: "Work", emoji: "💼" },
  { id: "family", label: "Family", emoji: "👨‍👩‍👧‍👦" },
  { id: "friends", label: "Friends", emoji: "👥" },
  { id: "studies", label: "Studies", emoji: "📚" },
  { id: "health", label: "Health", emoji: "🏥" },
  { id: "nothing", label: "Nothing Special", emoji: "😊" },
]

export function MoodReasonSelector({ onSelect, selectedReason }: MoodReasonSelectorProps) {
  return (
    <div>
      <label className="text-sm font-medium mb-3 block">What's the reason behind your mood?</label>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {reasons.map((reason) => (
          <button
            key={reason.id}
            onClick={() => onSelect(reason.id)}
            className={`p-3 rounded-lg border-2 transition-all text-center ${
              selectedReason === reason.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
            }`}
          >
            <div className="text-2xl mb-1">{reason.emoji}</div>
            <div className="text-sm font-medium">{reason.label}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
