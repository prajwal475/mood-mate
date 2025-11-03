"use client"

interface MoodColorSelectorProps {
  onSelect: (color: string) => void
  selectedColor?: string
}

const colors = [
  { id: "red", label: "Red", hex: "#ef4444" },
  { id: "orange", label: "Orange", hex: "#f97316" },
  { id: "yellow", label: "Yellow", hex: "#eab308" },
  { id: "green", label: "Green", hex: "#22c55e" },
  { id: "blue", label: "Blue", hex: "#3b82f6" },
  { id: "purple", label: "Purple", hex: "#a855f7" },
  { id: "pink", label: "Pink", hex: "#ec4899" },
  { id: "gray", label: "Gray", hex: "#6b7280" },
]

export function MoodColorSelector({ onSelect, selectedColor }: MoodColorSelectorProps) {
  return (
    <div>
      <label className="text-sm font-medium mb-3 block">If your mood were a color, what would it be?</label>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
        {colors.map((color) => (
          <button
            key={color.id}
            onClick={() => onSelect(color.id)}
            className={`w-12 h-12 rounded-full border-2 transition-all ${
              selectedColor === color.id ? "border-foreground scale-110" : "border-border"
            }`}
            style={{ backgroundColor: color.hex }}
            title={color.label}
          />
        ))}
      </div>
    </div>
  )
}
