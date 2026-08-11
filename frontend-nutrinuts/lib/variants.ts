export interface ProductVariant {
  weight: string
  label: string
  price: number
  originalPrice?: number
}

// 1kg price is your existing sellingPrice from DB
// 500g and 250g are calculated as fractions of it
export function getProductVariants(basePrice: number, baseOriginalPrice?: number): ProductVariant[] {
  return [
    {
      weight: '250g',
      label: '250g',
      price: Math.round(basePrice * 0.28), // slightly more than 1/4 — small pack premium
      originalPrice: baseOriginalPrice ? Math.round(baseOriginalPrice * 0.28) : undefined,
    },
    {
      weight: '500g',
      label: '500g',
      price: Math.round(basePrice * 0.52), // slightly more than 1/2
      originalPrice: baseOriginalPrice ? Math.round(baseOriginalPrice * 0.52) : undefined,
    },
    {
      weight: '1kg',
      label: '1kg',
      price: basePrice,
      originalPrice: baseOriginalPrice,
    },
  ]
}