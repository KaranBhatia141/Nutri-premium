'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'

interface StarSelectorProps {
  rating: number
  onChange: (rating: number) => void
}

export function StarSelector({ rating, onChange }: StarSelectorProps) {
  const [hovered, setHovered] = useState(0)

  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const value = i + 1
        return (
          <button
            key={i}
            type="button"
            onClick={() => onChange(value)}
            onMouseEnter={() => setHovered(value)}
            onMouseLeave={() => setHovered(0)}
            className="transition-transform hover:scale-110"
          >
            <Star
              size={28}
              className={
                value <= (hovered || rating)
                  ? 'fill-accent text-accent'
                  : 'text-muted-foreground'
              }
            />
          </button>
        )
      })}
    </div>
  )
}