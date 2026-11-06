import { ProductCard } from '@/components/product-card'
import { Product } from '@/lib/api/products'

interface ProductsGridProps {
  products: Product[]
  loading: boolean
  onAddToCart: (product: Product) => void
}

export function ProductsGrid({ products, loading, onAddToCart }: ProductsGridProps) {
  if (loading) return (
    <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-56 sm:h-72 rounded-xl bg-muted animate-pulse" />
      ))}
    </div>
  )

  if (products.length === 0) return (
    <div className="text-center py-12">
      <p className="text-foreground font-medium mb-2">No products found</p>
      <p className="text-muted-foreground text-sm">Try adjusting your filters or search query</p>
    </div>
  )

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  )
}