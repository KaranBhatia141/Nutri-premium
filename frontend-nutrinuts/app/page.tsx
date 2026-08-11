'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { SyncUser } from '@/components/sync-user'
import { HeroSection } from '@/components/home/hero-section'
import { BenefitsSection } from '@/components/home/benefits-section'
import { FeaturedProducts } from '@/components/home/featured-products'
import { CategoriesSection } from '@/components/home/categories-section'
import { TestimonialsSection } from '@/components/home/testimonials-section'
import { CtaSection } from '@/components/home/cta-section'
import { getAllProducts, Product } from '@/lib/api/products'
import { useCart } from '@/lib/hooks/use-cart'

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const { addSimpleToCart } = useCart()

  useEffect(() => {
    getAllProducts()
      .then(data => setFeaturedProducts(data.slice(0, 4)))
      .catch(console.error)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <SyncUser />
      <Navbar />
      <HeroSection />
      <BenefitsSection />
      <FeaturedProducts products={featuredProducts} onAddToCart={addSimpleToCart} />
      <CategoriesSection />
      <TestimonialsSection />
      <CtaSection />
      <Footer />
    </div>
  )
}