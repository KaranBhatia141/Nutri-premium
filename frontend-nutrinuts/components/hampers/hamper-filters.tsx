'use client'

import { hamperOccasions, hamperPriceRanges } from '@/lib/constants/hampers'

interface HamperFiltersProps {
  selectedOccasion: string
  selectedPrice: string
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating'
  onSelectOccasion: (id: string) => void
  onSelectPrice: (id: string) => void
  onSelectSort: (sort: 'featured' | 'price-low' | 'price-high' | 'rating') => void
  count: number
}

export function HamperFilters({
  selectedOccasion,
  selectedPrice,
  sortBy,
  onSelectOccasion,
  onSelectPrice,
  onSelectSort,
  count,
}: HamperFiltersProps) {
  return (
    <div className="space-y-6 mb-10">
      {/* Occasions Pills */}
      <div>
        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Filter by Occasion
        </label>
        <div className="flex flex-wrap gap-2">
          {hamperOccasions.map((occasion) => {
            const active = selectedOccasion === occasion.id
            return (
              <button
                key={occasion.id}
                onClick={() => onSelectOccasion(occasion.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-muted/70 text-foreground hover:bg-muted'
                }`}
              >
                {occasion.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Budget & Sort Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-border/60">
        {/* Budget Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-1">
            Budget:
          </span>
          {hamperPriceRanges.map((range) => {
            const active = selectedPrice === range.id
            return (
              <button
                key={range.id}
                onClick={() => onSelectPrice(range.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  active
                    ? 'border-primary bg-primary/10 text-primary font-semibold'
                    : 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/30'
                }`}
              >
                {range.label}
              </button>
            )
          })}
        </div>

        {/* Count and Sort Selector */}
        <div className="flex items-center justify-between sm:justify-end gap-3">
          <span className="text-sm text-muted-foreground">
            {count} {count === 1 ? 'Hamper' : 'Hampers'}
          </span>
          <select
            value={sortBy}
            onChange={(e) => onSelectSort(e.target.value as any)}
            className="text-xs bg-background border border-border rounded-lg px-3 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>
    </div>
  )
}

