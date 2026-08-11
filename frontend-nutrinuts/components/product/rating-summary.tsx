import { Star } from 'lucide-react'

interface RatingSummaryProps {
  avgRating: number
  reviewCount: number
}

export function RatingSummary({ avgRating, reviewCount }: RatingSummaryProps) {
  return (
    <div className="flex items-center gap-4 p-6 bg-card border border-border rounded-xl mb-6">
      <div className="text-center">
        <p className="text-5xl font-bold text-foreground">{avgRating.toFixed(1)}</p>
        <div className="flex justify-center gap-0.5 mt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={18}
              className={i < Math.round(avgRating) ? 'fill-accent text-accent' : 'text-muted-foreground'}
            />
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          {reviewCount} review{reviewCount !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  )
}