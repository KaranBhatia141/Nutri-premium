import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function CtaSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-primary/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Ready to Start Your Wellness Journey?
        </h2>
        <p className="text-primary-foreground/90 mb-8 text-lg">
          Explore our full collection of premium organic nuts and seeds today.
        </p>
        <Link href="/products">
          <Button size="lg" className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary">
            Shop the Collection
          </Button>
        </Link>
      </div>
    </section>
  )
}