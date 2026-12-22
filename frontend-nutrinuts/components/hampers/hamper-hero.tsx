import { Gift, Sparkles, HeartHandshake, ShieldCheck } from 'lucide-react'

export function HamperHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background py-16 md:py-20 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles size={14} /> Handcrafted Luxury Gifting
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4 tracking-tight">
          Curated Dry Fruit Gift Hampers
        </h1>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground mb-8">
          Celebrate life's special moments with our premium, handpicked nuts, seeds, and dry fruits in elegant artisanal packaging.
        </p>

        {/* Feature Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-4 border-t border-border/60">
          <div className="flex items-center justify-center gap-2 text-sm text-foreground/80">
            <Gift size={18} className="text-primary flex-shrink-0" />
            <span>Luxury Gift Packaging</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-foreground/80">
            <Sparkles size={18} className="text-primary flex-shrink-0" />
            <span>100% Grade-A Nuts</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-foreground/80">
            <HeartHandshake size={18} className="text-primary flex-shrink-0" />
            <span>Custom Message Cards</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-foreground/80">
            <ShieldCheck size={18} className="text-primary flex-shrink-0" />
            <span>Safe & Fresh Delivery</span>
          </div>
        </div>
      </div>
    </section>
  )
}

