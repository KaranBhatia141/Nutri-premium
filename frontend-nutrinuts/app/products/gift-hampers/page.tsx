'use client'

import { useState, useEffect, useMemo, Suspense } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductsGrid } from '@/components/product/products-grid'
import { HamperHero } from '@/components/hampers/hamper-hero'
import { HamperFilters } from '@/components/hampers/hamper-filters'
import { CorporateInquiryBanner } from '@/components/hampers/corporate-inquiry-banner'
import { getAllProducts, Product } from '@/lib/api/products'
import { hamperOccasions, hamperPriceRanges } from '@/lib/constants/hampers'
import { useCart } from '@/lib/hooks/use-cart'

function GiftHampersContent() {
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedOccasion, setSelectedOccasion] = useState('all')
  const [selectedPrice, setSelectedPrice] = useState('all')
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured')

  const { addSimpleToCart } = useCart()

  useEffect(() => {
    getAllProducts()
      .then(setAllProducts)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  // Filter products by category === 'gift-hampers' (or hamper/gift box keywords)
  const hamperProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const category = (product.category || '').toLowerCase()
      const name = (product.name || '').toLowerCase()
      return (
        category === 'gift-hampers' ||
        category === 'hampers' ||
        category === 'gifting' ||
        name.includes('hamper') ||
        name.includes('gift box')
      )
    })
  }, [allProducts])

  // Apply sub-filters: occasion, price, and sorting
  const filteredHampers = useMemo(() => {
    let result = [...hamperProducts]

    // 1. Occasion filter
    if (selectedOccasion !== 'all') {
      const occasionConfig = hamperOccasions.find((o) => o.id === selectedOccasion)
      if (occasionConfig?.keywords && occasionConfig.keywords.length > 0) {
        result = result.filter((item) => {
          const text = `${item.name} ${item.description || ''}`.toLowerCase()
          return occasionConfig.keywords!.some((keyword) => text.includes(keyword))
        })
      }
    }

    // 2. Budget filter
    if (selectedPrice !== 'all') {
      const priceConfig = hamperPriceRanges.find((r) => r.id === selectedPrice)
      if (priceConfig) {
        result = result.filter((item) => item.price >= priceConfig.min && item.price <= priceConfig.max)
      }
    }

    // 3. Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
    }

    return result
  }, [hamperProducts, selectedOccasion, selectedPrice, sortBy])

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <HamperHero />

        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          {/* Filters & Controls */}
          <HamperFilters
            selectedOccasion={selectedOccasion}
            selectedPrice={selectedPrice}
            sortBy={sortBy}
            onSelectOccasion={setSelectedOccasion}
            onSelectPrice={setSelectedPrice}
            onSelectSort={setSortBy}
            count={filteredHampers.length}
          />

          {/* Product Grid */}
          <ProductsGrid
            products={filteredHampers}
            loading={loading}
            onAddToCart={addSimpleToCart}
          />

          {/* Corporate & Bulk Inquiry Banner */}
          <CorporateInquiryBanner />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function GiftHampersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <GiftHampersContent />
    </Suspense>
  )
}

