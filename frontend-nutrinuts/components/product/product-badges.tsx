interface ProductBadgesProps {
  discount: number
  originalPrice?: number
  isNew: boolean
  isSale: boolean
}

export function ProductBadges({ discount, originalPrice, isNew, isSale }: ProductBadgesProps) {
  return (
    <>
      {originalPrice && discount > 0 && (
        <div className="absolute top-6 left-6 bg-destructive text-white px-4 py-2 rounded-full font-semibold">
          Save {discount}%
        </div>
      )}
      {isNew && (
        <div className="absolute top-6 right-6 bg-green-500 text-white px-4 py-2 rounded-full font-semibold text-sm">
          New
        </div>
      )}
      {isSale && !originalPrice && (
        <div className="absolute top-6 left-6 bg-destructive text-white px-4 py-2 rounded-full font-semibold text-sm">
          Sale
        </div>
      )}
    </>
  )
}