'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Star } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import type { Product } from '@/lib/api/products'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)
    onAddToCart(product)
    setTimeout(() => setIsAdding(false), 300)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const isHamper = product.category === 'gift-hampers' || product.id?.startsWith('hamper-')
  const productHref = isHamper ? `/products/gift-hampers/${product.id}` : `/products/${product.id}`

  return (
    <Link href={productHref}>
      <div className="group cursor-pointer h-full">
        <div className="relative mb-4 overflow-hidden rounded-xl bg-muted aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {product.isSale && (
              <Badge className="bg-destructive text-white">
                -{discount}%
              </Badge>
            )}
            {product.isNew && (
              <Badge className="bg-accent text-accent-foreground">
                New
              </Badge>
            )}
          </div>
        </div>

        <div className="space-y-2">
          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < Math.round(product.rating)
                      ? 'fill-accent text-accent'
                      : 'text-muted-foreground'
                  }
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({product.reviews})</span>
          </div>

          {/* Name */}
          <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">₹{product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Benefits */}
          <div className="flex gap-1 flex-wrap">
            {product.benefits.slice(0, 2).map((benefit) => (
              <span
                key={benefit}
                className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full"
              >
                {benefit}
              </span>
            ))}
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={(e) => {
              e.preventDefault()
              handleAddToCart()
            }}
            className={`w-full mt-3 bg-primary hover:bg-primary/90 text-primary-foreground transition-all ${
              isAdding ? 'ring-2 ring-primary/50' : ''
            }`}
          >
            {isAdding ? 'Added!' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </Link>
  )
}
