import { Star } from 'lucide-react'

const testimonials = [
  { name: 'Sarah Mitchell', role: 'Health Coach', text: 'The quality and freshness of these nuts is exceptional. I recommend them to all my clients.' },
  { name: 'James Chen', role: 'Fitness Enthusiast', text: 'Perfect for my post-workout snacks. Sustainable packaging is a huge plus!' },
  { name: 'Emma Rodriguez', role: 'Nutritionist', text: 'Organic, fair-trade, and truly premium quality. This is what I trust for my family.' },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Customers Say</h2>
          <p className="text-muted-foreground">Join thousands of satisfied customers enjoying premium quality nuts</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="p-8 rounded-xl bg-background border border-border hover:border-primary transition-colors">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={18} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground mb-6">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}