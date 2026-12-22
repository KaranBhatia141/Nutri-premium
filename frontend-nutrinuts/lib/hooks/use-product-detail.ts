import { useState, useEffect } from 'react'
import { getProductById, getAllProducts, Product } from '@/lib/api/products'
import { getProductVariants, ProductVariant } from '@/lib/variants'

export function useProductDetail(productId: string) {
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const [p, all] = await Promise.all([
          getProductById(productId),
          getAllProducts(),
        ])

        setProduct(p)
        setRelatedProducts(
          all.filter(x => x.category === p?.category && x.id !== productId).slice(0, 4)
        )
      } catch (err) {
        console.error(err)
        setProduct(null)
        setRelatedProducts([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [productId])

  const isHamper = product?.category === 'gift-hampers' || product?.id?.startsWith('hamper-')

  const variants: ProductVariant[] = product
    ? isHamper
      ? [
          {
            weight: 'Standard Box',
            label: 'Gift Hamper Box',
            price: product.price,
            originalPrice: product.originalPrice,
          },
        ]
      : getProductVariants(product.price, product.originalPrice)
    : []

  useEffect(() => {
    if (variants.length > 0) {
      if (isHamper) {
        setSelectedVariant(variants[0])
      } else if (!selectedVariant) {
        setSelectedVariant(variants[2] || variants[0])
      }
    }
  }, [product, isHamper])

  const discount = selectedVariant?.originalPrice
    ? Math.round(((selectedVariant.originalPrice - selectedVariant.price) / selectedVariant.originalPrice) * 100)
    : 0

  return { product, relatedProducts, loading, variants, selectedVariant, setSelectedVariant, discount, isHamper }
}