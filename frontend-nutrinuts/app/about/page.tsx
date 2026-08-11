import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Leaf, Droplets, Heart, Shield, Star, Zap } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const values = [
  {
    icon: Leaf,
    title: 'Certified Organic',
    description:
      'Every product we sell carries certified organic status. No pesticides, no artificial additives — just pure, natural goodness sourced the way nature intended.',
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description:
      'Each batch is tested for freshness, purity, and nutritional integrity before it reaches you. We never compromise on what goes into your hands.',
  },
  {
    icon: Heart,
    title: 'Fair Trade Sourcing',
    description:
      'We work directly with farmers who are paid fairly for their work. When you choose Nutri Premium, you support livelihoods across India and beyond.',
  },
  {
    icon: Droplets,
    title: 'Sustainably Packaged',
    description:
      'Our packaging is designed to minimise waste. Recyclable materials, minimal plastic, maximum responsibility — because the planet matters as much as your health.',
  },
  {
    icon: Zap,
    title: 'Nutrient Dense',
    description:
      'Nuts and seeds are among the most nutrient-dense foods on earth. We select varieties that deliver maximum protein, healthy fats, and essential minerals per handful.',
  },
  {
    icon: Star,
    title: 'Trusted by Thousands',
    description:
      'From fitness enthusiasts to home cooks, over 10,000 customers choose Nutri Premium every month. Our reviews speak louder than any claim we could make.',
  },
]

const stats = [
  { value: '10,000+', label: 'Happy Customers' },
  { value: '100%', label: 'Organic Certified' },
  { value: '8+', label: 'Premium Products' },
  { value: '4.8★', label: 'Average Rating' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-b from-secondary to-background py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary font-semibold text-sm tracking-widest mb-4 uppercase">
            Our Story
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            We believe real food
            <br />
            <span className="text-primary">shouldn't be complicated.</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            Nutri Premium started with a simple idea — make it easy for people
            to eat better by giving them access to the highest quality nuts and
            seeds, sourced honestly and delivered with care.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border bg-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="font-serif text-3xl font-bold text-primary mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">
                Our Mission
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                Nutrition you can trust, from farms you can believe in
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We started Nutri Premium because we were frustrated with the
                alternatives — products full of preservatives, vague sourcing,
                and marketing that said more than the ingredients did.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                So we went directly to the source. We built relationships with
                certified organic farms across India, created our own quality
                standards, and made a promise to our customers: every product
                we sell is exactly what we say it is.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                That promise hasn't changed. And it never will.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop"
                  alt="Fresh organic nuts and seeds"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground rounded-xl p-4 shadow-lg">
                <p className="font-bold text-2xl">100%</p>
                <p className="text-sm opacity-90">Organic</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">
              Why Choose Us
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Six reasons customers stay with us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're not the cheapest option — and we're proud of that. Here's
              what you're actually paying for.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <value.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-3 text-lg">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden bg-muted shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1592921870789-04563d55041c?q=80&w=1974&auto=format&fit=crop"
                  alt="Organic farm sourcing"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground rounded-xl p-4 shadow-lg">
                <p className="font-bold text-2xl">Fair</p>
                <p className="text-sm opacity-90">Trade</p>
              </div>
            </div>
            <div>
              <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-3">
                Our Promise
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                If you're not happy, neither are we
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Every order comes with our freshness guarantee. If your product
                doesn't meet your expectations — the taste, the texture, the
                quality — we'll make it right. No forms, no hassle.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                That's the Nutri Premium promise. And it's backed by over
                10,000 customers who've trusted us with their nutrition.
              </p>
              <Link href="/products">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Shop Our Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-primary-foreground mb-4">
            Ready to eat better?
          </h2>
          <p className="text-primary-foreground/90 mb-8">
            Join thousands of customers who've made Nutri Premium part of their
            daily routine.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/products">
              <Button
                size="lg"
                className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary"
              >
                Shop Now
              </Button>
            </Link>
            <Link href="/products">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              >
                View Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}