'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ProductCard } from '@/components/product-card'
import { Star, Gift, ShieldCheck, HeartHandshake, Truck, Minus, Plus, Heart, Share2, Sparkles, MessageCircle } from 'lucide-react'
import { getProductById, getAllProducts, Product } from '@/lib/api/products'
import { useCart } from '@/lib/hooks/use-cart'

export default function HamperDetailPage() {
  const params = useParams()
  const hamperId = params?.id as string

  const [hamper, setHamper] = useState<Product | null>(null)
  const [relatedHampers, setRelatedHampers] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [isFavorited, setIsFavorited] = useState(false)
  const [greetingMessage, setGreetingMessage] = useState('')

  const { addToCart, addSimpleToCart, isAddedToCart } = useCart()

  useEffect(() => {
    async function fetchHamper() {
      if (!hamperId) return

      try {
        const [apiItem, all] = await Promise.all([
          getProductById(hamperId),
          getAllProducts().catch(() => []),
        ])

        setHamper(apiItem)

        const allHampers = all.filter(
          (item) =>
            (item.category || '').toLowerCase() === 'gift-hampers' &&
            item.id !== hamperId
        )
        setRelatedHampers(allHampers.slice(0, 3))
      } catch (err) {
        console.error(err)
        setHamper(null)
        setRelatedHampers([])
      } finally {
        setLoading(false)
      }
    }

    fetchHamper()
  }, [hamperId])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="aspect-square rounded-2xl bg-muted animate-pulse" />
            <div className="space-y-4">
              <div className="h-8 bg-muted rounded w-2/3 animate-pulse" />
              <div className="h-6 bg-muted rounded w-1/3 animate-pulse" />
              <div className="h-32 bg-muted rounded animate-pulse" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!hamper) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">Hamper Not Found</h2>
          <p className="text-muted-foreground mb-6">The gift hamper you are looking for does not exist or has been moved.</p>
          <Link href="/products/gift-hampers">
            <Button>Back to Gift Hampers</Button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  const rawPrice = hamper.price ?? (hamper as any).sellingPrice ?? 0
  const price = typeof rawPrice === 'number' ? rawPrice : parseFloat(rawPrice) || 0
  const rawOriginal = hamper.originalPrice
  const originalPrice = rawOriginal ? (typeof rawOriginal === 'number' ? rawOriginal : parseFloat(rawOriginal)) : null
  const discount = originalPrice && originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0

  const imageUrl = hamper.image || '/placeholder.jpg'

  const handleAddToCart = () => {
    // Add to cart with standard hamper variant
    const hamperVariant = {
      weight: 'Standard Box',
      label: 'Gift Box',
      price: price,
      originalPrice: originalPrice || undefined,
    }
    addToCart(hamper, hamperVariant, quantity)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumbs */}
      <div className="bg-secondary/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 text-sm items-center">
            <Link href="/" className="text-primary hover:underline">Home</Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/products/gift-hampers" className="text-primary hover:underline font-medium">Gift Hampers</Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground truncate max-w-xs sm:max-w-md">{hamper.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14 mb-16">
          {/* Hamper Image Display */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-border shadow-sm flex items-center justify-center p-6 sm:p-8">
            <img
              src={imageUrl}
              alt={hamper.name}
              className="w-full h-full max-h-[500px] object-contain hover:scale-105 transition-transform duration-300"
            />
            {discount > 0 && (
              <Badge className="absolute top-4 left-4 bg-destructive text-white text-sm px-2.5 py-1 shadow-sm">
                Save {discount}%
              </Badge>
            )}
            <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2.5 py-1 shadow-sm">
              Curated Gift Hamper
            </Badge>
          </div>

          {/* Hamper Details & Actions */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider bg-primary/10 px-2.5 py-1 rounded-full">
                  Festive & Luxury Gifting
                </span>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className={i < Math.round(hamper.rating || 5) ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/40'}
                      />
                    ))}
                  </div>
                  <span>({hamper.reviews || 0} reviews)</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
                {hamper.name}
              </h1>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl sm:text-4xl font-bold text-primary">₹{price.toFixed(2)}</span>
                {originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">₹{originalPrice.toFixed(2)}</span>
                )}
                {discount > 0 && (
                  <span className="text-sm font-semibold text-green-600 bg-green-500/10 px-2 py-0.5 rounded">
                    {discount}% OFF
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  {hamper.description}
                </p>
              </div>

              {/* What's Inside / Benefits */}
              {hamper.benefits && hamper.benefits.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">
                    Box Contents & Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {hamper.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-secondary/50 border border-border/60">
                        <Sparkles size={14} className="text-primary flex-shrink-0" />
                        <span className="text-xs sm:text-sm text-foreground font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Free Gift Note Option */}
              <div className="mb-8 p-4 rounded-xl border border-primary/20 bg-primary/5">
                <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-2">
                  <Gift size={16} /> Free Personalized Greeting Card
                </div>
                <input
                  type="text"
                  placeholder="Optional: Add a recipient name or personal message (e.g., Happy Diwali from Rahul!)"
                  value={greetingMessage}
                  onChange={(e) => setGreetingMessage(e.target.value)}
                  className="w-full text-xs sm:text-sm px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex gap-4 mb-8">
                <div className="flex items-center gap-3 border border-border rounded-lg p-2.5 bg-background">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 hover:bg-muted rounded transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="font-semibold text-foreground w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 hover:bg-muted rounded transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground h-auto py-3 text-base font-semibold transition-all"
                >
                  {isAddedToCart ? '✓ Added to Cart' : 'Add Hamper to Cart'}
                </Button>

                <button
                  onClick={() => setIsFavorited(!isFavorited)}
                  className={`p-3 border rounded-lg transition-colors ${
                    isFavorited ? 'bg-accent text-accent-foreground border-accent' : 'border-border hover:bg-muted'
                  }`}
                >
                  <Heart size={20} fill={isFavorited ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Gifting Guarantee Badges */}
              <div className="grid grid-cols-2 gap-3 pt-6 border-t border-border">
                <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                  <Gift size={18} className="text-primary flex-shrink-0" />
                  <span>Artisanal Gift Box Packaging</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                  <ShieldCheck size={18} className="text-primary flex-shrink-0" />
                  <span>100% Sealed Grade-A Dry Fruits</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                  <Truck size={18} className="text-primary flex-shrink-0" />
                  <span>Secure Cushion Bubble Packaging</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                  <HeartHandshake size={18} className="text-primary flex-shrink-0" />
                  <span>Doorstep Direct Gifting</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Corporate Orders Assistance */}
        <div className="mb-16 p-6 rounded-2xl bg-secondary/40 border border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-serif text-lg font-bold">Ordering 10+ hampers for a wedding or corporate event?</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">Enjoy custom branding and exclusive bulk discounts.</p>
          </div>
          <a
            href="https://wa.me/?text=Hi%2C%20I%20would%20like%20to%20order%20bulk%20gift%20hampers."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0"
          >
            <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-600/10 gap-2">
              <MessageCircle size={16} /> Bulk WhatsApp Inquiry
            </Button>
          </a>
        </div>

        {/* Related Hampers */}
        {relatedHampers.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6">More Curated Gift Hampers</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedHampers.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onAddToCart={() => addSimpleToCart(item)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

