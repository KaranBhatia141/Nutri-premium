import { ProductBadges } from './product-badges'

interface ProductImageProps {
  image: string
  name: string
  discount: number
  originalPrice?: number
  isNew: boolean
  isSale: boolean
}

export function ProductImage({ image, name, discount, originalPrice, isNew, isSale }: ProductImageProps) {
  return (
    <div className="relative">
      <div className="aspect-square rounded-2xl overflow-hidden bg-muted mb-4">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <ProductBadges discount={discount} originalPrice={originalPrice} isNew={isNew} isSale={isSale} />
    </div>
  )
}