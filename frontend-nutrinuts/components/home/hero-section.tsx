import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-secondary to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary font-semibold mb-4 text-sm tracking-wide">PREMIUM NUTRITION</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Nature&apos;s Perfect Snack
            </h1>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Discover our collection of organic, sustainably sourced nuts and seeds. Packed with nutrition, crafted with care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">Shop Now</Button>
              </Link>
              <Button variant="outline" className="w-full sm:w-auto border-primary text-primary hover:bg-primary/5">Learn More</Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1596812179749-82d8af17b7e5?q=80&w=2070&auto=format&fit=crop"
                alt="Premium nuts collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}