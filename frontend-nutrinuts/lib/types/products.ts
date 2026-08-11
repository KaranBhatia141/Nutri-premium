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
  benefits: string      // comma separated: "High Protein, Heart Healthy"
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
  benefits: '',
  isNew: false,
  isSale: false,
}