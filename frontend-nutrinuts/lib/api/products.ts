import { api } from '@/lib/axios'

export interface Product {
  id: string
  name: string
  category: string
  description: string
  image: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  benefits: string[]
  isSale: boolean
  isNew: boolean
}

interface BackendProduct {
  id: string
  name: string
  category: string
  description: string
  image: string
  sellingPrice: number
  originalPrice?: number
  stock: number
  benefits: string[]
  isNew: boolean
  isSale: boolean
  reviews?: { rating: number }[]
}

function mapProduct(p: BackendProduct): Product {
  const ratings = p.reviews?.map(r => r.rating) ?? []
  const avgRating = ratings.length
    ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length
    : 0

  return {
    id: p.id,
    name: p.name,
    category: p.category,
    description: p.description,
    image: p.image,
    price: p.sellingPrice,
    originalPrice: p.originalPrice,
    rating: Math.round(avgRating * 10) / 10,
    reviews: ratings.length,
    benefits: p.benefits ?? [],
    isSale: p.isSale,
    isNew: p.isNew,
  }
}

export async function getAllProducts(): Promise<Product[]> {
  const { data } = await api.get<BackendProduct[]>('/product')
  return data.map(mapProduct)
}

export async function getProductById(id: string): Promise<Product | null> {
  try {
    const { data } = await api.get<BackendProduct>(`/product/${id}`)
    return mapProduct(data)
  } catch {
    return null
  }
}