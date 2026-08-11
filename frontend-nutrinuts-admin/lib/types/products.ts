export interface Product {
  id: string
  name: string
  category: string
  description: string
  image: string
  purchasePrice: number
  sellingPrice: number
  originalPrice?: number
  purchaseDate: string
  stock: number
  benefits: string[]
  isNew: boolean
  isSale: boolean
  createdAt: string
  updatedAt: string
}

export interface ProductForm {
  name: string
  category: string
  description: string
  purchasePrice: string
  sellingPrice: string
  originalPrice: string
  purchaseDate: string
  stock: string
  image: string
  isNew: boolean
  isSale: boolean
}

export const initialForm: ProductForm = {
  name: '',
  category: '',
  description: '',
  purchasePrice: '',
  sellingPrice: '',
  originalPrice: '',
  purchaseDate: '',
  stock: '',
  image: '',
  isNew: false,
  isSale: false,
}