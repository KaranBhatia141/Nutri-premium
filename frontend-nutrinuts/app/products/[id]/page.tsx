'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { ProductImage } from '@/components/product/product-image'
import { SizeSelector } from '@/components/product/size-selector'
import { ProductActions } from '@/components/product/product-actions'
import { ProductFeatures } from '@/components/product/product-features'
import { HamperFeatures } from '@/components/hampers/hamper-features'
import { ReviewList } from '@/components/product/review-list'
import { Star, Gift } from 'lucide-react'
import Link from 'next/link'
import { useProductDetail } from '@/lib/hooks/use-product-detail'
import { useCart } from '@/lib/hooks/use-cart'

export default function ProductDetailPage() {
  const { product, relatedProducts, loading, variants, selectedVariant, setSelectedVariant, discount, isHamper } = useProductDetail(useParams().id as string)
  const { addToCart, addSimpleToCart, isAddedToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [isFavorited, setIsFavorited] = useState(false)

  if (loading) return (
    <div className="min-h-screen bg-background"><Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-square rounded-2xl bg-muted animate-pulse" />
          <div className="flex flex-col gap-4">
            {[...Array(5)].map((_, i) => <div key={i} className="h-10 bg-muted rounded animate-pulse" />)}
          </div>
        </div>
      </div>
    <Footer /></div>
  )

  if (!product) return (
    <div className="min-h-screen bg-background"><Navbar />
      <div className="max-w-7xl mx-auto px-4 py-12">
        <p className="text-center text-foreground">Product not found</p>
      </div>
    <Footer /></div>
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="bg-secondary/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 text-sm items-center">
            <Link href="/" className="text-primary hover:underline">Home</Link>
            <span className="text-muted-foreground">/</span>
            {isHamper ? (
              <>
                <Link href="/products/gift-hampers" className="text-primary hover:underline">Gift Hampers</Link>
                <span className="text-muted-foreground">/</span>
              </>
            ) : (
              <>
                <Link href="/products" className="text-primary hover:underline">Products</Link>
                <span className="text-muted-foreground">/</span>
              </>
            )}
            <span className="text-foreground truncate max-w-xs sm:max-w-md">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12 mb-16">

          <ProductImage
            image={product.image}
            name={product.name}
            discount={discount}
            originalPrice={selectedVariant?.originalPrice}
            isNew={product.isNew}
            isSale={product.isSale}
          />

          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-sm text-primary font-semibold uppercase">{product.category}</span>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} className={i < Math.round(product.rating) ? 'fill-accent text-accent' : 'text-muted-foreground'} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
              </div>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">{product.name}</h1>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-primary">
                ₹{((selectedVariant?.price ?? product.price) ?? 0).toFixed(2)}
              </span>
              {selectedVariant?.originalPrice != null && (
                <span className="text-lg text-muted-foreground line-through">
                  ₹{Number(selectedVariant.originalPrice).toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-muted-foreground mb-8 leading-relaxed">{product.description}</p>

            {isHamper ? (
              <div className="mb-8 p-4 rounded-xl border border-primary/20 bg-primary/5">
                <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-1">
                  <Gift size={16} /> Ready-to-Gift Packaging Included
                </div>
                <p className="text-xs text-muted-foreground">
                  Delivered in an elegant gift box with ribbon seal and an optional custom handwritten greeting card.
                </p>
              </div>
            ) : (
              <SizeSelector variants={variants} selectedVariant={selectedVariant} onSelect={setSelectedVariant} />
            )}

            {product.benefits.length > 0 && (
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-4">Key Benefits</h3>
                <div className="grid grid-cols-2 gap-3">
                  {product.benefits.map(benefit => (
                    <div key={benefit} className="flex items-center gap-2 p-3 rounded-lg bg-secondary">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <ProductActions
              quantity={quantity}
              isAddedToCart={isAddedToCart}
              isFavorited={isFavorited}
              onQuantityChange={setQuantity}
              onAddToCart={() => selectedVariant && addToCart(product, selectedVariant, quantity)}
              onFavorite={() => setIsFavorited(!isFavorited)}
            />

            {isHamper ? <HamperFeatures /> : <ProductFeatures />}
          </div>
        </div>

        <ReviewList productId={product.id} />

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8">Related Products</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} onAddToCart={() => addSimpleToCart(p)} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}