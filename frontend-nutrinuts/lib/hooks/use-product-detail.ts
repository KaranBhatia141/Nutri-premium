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
      const [p, all] = await Promise.all([
        getProductById(productId),
        getAllProducts(),
      ])
      setProduct(p)
      setRelatedProducts(
        all.filter(x => x.category === p?.category && x.id !== productId).slice(0, 4)
      )
      setLoading(false)
    }
    load()
  }, [productId])

  const variants = product ? getProductVariants(product.price, product.originalPrice) : []

  useEffect(() => {
    if (variants.length > 0 && !selectedVariant) {
      setSelectedVariant(variants[2]) // default to 1kg
    }
  }, [product])

  const discount = selectedVariant?.originalPrice
    ? Math.round(((selectedVariant.originalPrice - selectedVariant.price) / selectedVariant.originalPrice) * 100)
    : 0

  return { product, relatedProducts, loading, variants, selectedVariant, setSelectedVariant, discount }
}