import { ProductForm } from '@/lib/types/products'

export function validateProductForm(form: ProductForm, hasImage: boolean): string {
  if (!form.name.trim()) return 'Product name is required'
  if (!form.category) return 'Category is required'
  if (!form.sellingPrice) return 'Selling price is required'
  if (!form.purchasePrice) return 'Purchase price is required'
  if (!form.stock) return 'Stock is required'
  if (!form.purchaseDate) return 'Purchase date is required'
  if (!hasImage) return 'Product image is required'
  return ''
}