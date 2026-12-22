import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
import { Product } from '@/lib/api/products'

interface FeaturedProductsProps {
  products: Product[]
  onAddToCart: (product: Product) => void
}

export function FeaturedProducts({ products, onAddToCart }: FeaturedProductsProps) {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-8 sm:mb-12">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">Featured Products</h2>
            <p className="text-muted-foreground mt-2">Bestsellers from our premium collection</p>
          </div>
          <Link href="/products">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">View All</Button>
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-56 sm:h-72 rounded-xl bg-muted animate-pulse" />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}