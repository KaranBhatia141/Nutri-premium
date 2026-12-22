'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FormField } from '@/components/common/form-feild'
import { FormError } from '@/components/common/form-error'
import { ImageUpload } from '@/components/common/image-upload'
import { ProductForm, initialForm } from '@/lib/types/products'
import { CATEGORIES, formatCategoryLabel } from '@/lib/constants/categories'
import { api } from '@/lib/axios'
import { uploadToCloudinary } from '@/lib/cloudinary'
import { validateProductForm } from '@/lib/validations/product'
import { useImageUpload } from '@/lib/hooks/use-image-upload'

const inputClass = 'px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm'

export default function AddProductPage() {
  const router = useRouter()
  const [form, setForm] = useState<ProductForm>(initialForm)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [benefits, setBenefits] = useState<string[]>([])
  const [benefitInput, setBenefitInput] = useState('') 
  const { imageFile, previewUrl, error: imageError, handleFileChange } = useImageUpload()

  const isLoading = uploading || saving
  const displayError = error || imageError

  function handleChange(
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
) {
  const { name, value, type } = e.target
  setForm((prev: ProductForm) => ({
    ...prev,
    [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
  }))
}

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const validationError = validateProductForm(form, !!imageFile || !!form.image)
    if (validationError) return setError(validationError)

    setSaving(true)
    try {
      setUploading(true)
      const imageUrl = imageFile ? await uploadToCloudinary(imageFile) : form.image
      setUploading(false)

      await api.post('/product', {
        name: form.name.trim(),
        category: form.category,
        description: form.description.trim(),
        image: imageUrl,
        purchasePrice: parseFloat(form.purchasePrice),
        sellingPrice: parseFloat(form.sellingPrice),
        purchaseDate: form.purchaseDate,
        stock: parseInt(form.stock),
        benefits,           
        isNew: form.isNew , 
        isSale: form.isSale
      })
      router.push('/products')
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Something went wrong')
    } finally {
      setSaving(false)
      setUploading(false)
    }
  }
  function addBenefit() {
  const trimmed = benefitInput.trim()
  if (!trimmed || benefits.includes(trimmed)) return
  setBenefits(prev => [...prev, trimmed])
  setBenefitInput('')
}

function removeBenefit(index: number) {
  setBenefits(prev => prev.filter((_, i) => i !== index))
}

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div className="flex items-center gap-4">
        <Link href="/products">
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <ArrowLeft size={20} className="text-foreground" />
          </button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Add product</h1>
          <p className="text-muted-foreground mt-1">Fill in the details and upload an image</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <ImageUpload previewUrl={previewUrl} imageFile={imageFile} isLoading={isLoading} onFileChange={handleFileChange} />

        <FormField label="Product name" required>
          <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Organic Raw Almonds" className={inputClass} />
        </FormField>

        <FormField label="Category" required>
          <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
            <option value="">Select a category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{formatCategoryLabel(cat)}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Description">
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Short product description..." rows={3} className={`${inputClass} resize-none`} />
        </FormField>

        <div className="grid grid-cols-2 gap-4">
          <FormField label="Purchase price (₹)" required>
            <input name="purchasePrice" type="number" min="0" step="0.01" value={form.purchasePrice} onChange={handleChange} placeholder="500" className={inputClass} />
          </FormField>
          <FormField label="Selling price (₹)" required>
            <input name="sellingPrice" type="number" min="0" step="0.01" value={form.sellingPrice} onChange={handleChange} placeholder="799" className={inputClass} />
          </FormField>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField label="Stock (units)" required>
            <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} placeholder="50" className={inputClass} />
          </FormField>
          <FormField label="Purchase date" required>
            <input name="purchaseDate" type="date" value={form.purchaseDate} onChange={handleChange} className={inputClass} />
          </FormField>
        </div>

        {/* Original price */}
       <FormField label="Original price (₹) — only if on sale">
       <input
        name="originalPrice"
        type="number"
        min="0"
        step="0.01"
        value={form.originalPrice}
        onChange={handleChange}
        placeholder="999"
        className={inputClass}
       />
     </FormField>

{/* Benefits */}
<FormField label="Benefits">
  {benefits.length > 0 && (
    <div className="flex flex-wrap gap-2 mb-2">
      {benefits.map((benefit, i) => (
        <span
          key={i}
          className="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
        >
          {benefit}
          <button
            type="button"
            onClick={() => removeBenefit(i)}
            className="hover:text-destructive transition-colors ml-1 font-bold"
          >
            ×
          </button>
        </span>
      ))}
    </div>
  )}
  <div className="flex gap-2">
    <input
      value={benefitInput}
      onChange={(e) => setBenefitInput(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault()
          addBenefit()
        }
      }}
      placeholder="e.g. High in Protein"
      className={`flex-1 ${inputClass}`}
    />
    <button
      type="button"
      onClick={addBenefit}
      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
    >
      + Add
    </button>
  </div>
  <p className="text-xs text-muted-foreground mt-1">
    Press Enter or click Add after each benefit
  </p>
</FormField>

{/* Badges */}
<div className="flex items-center gap-6">
  <label className="flex items-center gap-2 cursor-pointer">
    <input
      type="checkbox"
      name="isNew"
      checked={form.isNew}
      onChange={handleChange}
      className="w-4 h-4 accent-primary"
    />
    <span className="text-sm font-medium text-foreground">Mark as New</span>
  </label>
  <label className="flex items-center gap-2 cursor-pointer">
    <input
      type="checkbox"
      name="isSale"
      checked={form.isSale}
      onChange={handleChange}
      className="w-4 h-4 accent-primary"
    />
    <span className="text-sm font-medium text-foreground">Mark as Sale</span>
  </label>
</div>

        <FormError message={displayError} />

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" disabled={isLoading} className="gap-2">
            {isLoading && <Loader2 size={16} className="animate-spin" />}
            {uploading ? 'Uploading image...' : saving ? 'Saving product...' : 'Save product'}
          </Button>
          <Link href="/products">
            <Button type="button" variant="outline" disabled={isLoading}>Cancel</Button>
          </Link>
        </div>
      </form>
    </div>
  )
}