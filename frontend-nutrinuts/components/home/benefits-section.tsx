import { Leaf, Droplets, Zap, Star } from 'lucide-react'

const benefits = [
  { icon: Leaf, title: 'Organic & Natural', description: 'Certified organic nuts with no artificial additives or preservatives.' },
  { icon: Droplets, title: 'Sustainably Sourced', description: 'Fair trade practices supporting local farmers and ecosystems.' },
  { icon: Zap, title: 'Nutrient Dense', description: 'Packed with proteins, healthy fats, and essential minerals.' },
  { icon: Star, title: 'Premium Quality', description: 'Carefully selected and tested for freshness and purity.' },
]

export function BenefitsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Nutri Premium?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We&apos;re committed to bringing you the highest quality nuts with authentic sourcing and sustainable practices.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {benefits.map((benefit, i) => (
            <div key={i} className="p-6 rounded-xl bg-card border border-border hover:border-primary transition-colors">
              <benefit.icon size={32} className="text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}