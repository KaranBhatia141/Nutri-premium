'use client'

import { Suspense } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'
import { useProducts } from '@/lib/hooks/use-products'
import { ProductsFilters } from '@/components/product/products-filters'
import { ProductsGrid } from '@/components/product/products-grid'
import { useCart } from '@/lib/hooks/use-cart'

function ProductsContent() {
  const {
    loading, filteredProducts,
    searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory,
    selectedPrice, setSelectedPrice,
    sortBy, setSortBy,
    showFilters, setShowFilters,
  } = useProducts()

  const { addSimpleToCart } = useCart()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="bg-secondary/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">Our Products</h1>
          <p className="text-muted-foreground">Discover our full collection of premium organic nuts and seeds</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <div className={`lg:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <ProductsFilters
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              selectedPrice={selectedPrice}
              sortBy={sortBy}
              onSearch={setSearchQuery}
              onCategory={setSelectedCategory}
              onPrice={setSelectedPrice}
              onSort={setSortBy}
              onClose={() => setShowFilters(false)}
            />
          </div>

          {/* Grid */}
          <div className="flex-1">
            <div className="mb-6 lg:hidden">
              <Button onClick={() => setShowFilters(!showFilters)} variant="outline" className="w-full border-primary text-primary hover:bg-primary/5">
                <ChevronDown size={16} className="mr-2" />
                {showFilters ? 'Hide' : 'Show'} Filters
              </Button>
            </div>
            <p className="text-muted-foreground text-sm mb-6">
              Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            </p>
            <ProductsGrid
              products={filteredProducts}
              loading={loading}
              onAddToCart={addSimpleToCart}
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading products...</div>}>
      <ProductsContent />
    </Suspense>
  )
}