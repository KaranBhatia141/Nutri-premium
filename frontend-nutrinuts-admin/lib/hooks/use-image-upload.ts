import { useState } from 'react'

export function useImageUpload() {
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [error, setError] = useState('')

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.match(/^image\/(jpg|jpeg|png|webp)$/))
      return setError('Only jpg, jpeg, png, webp allowed')
    if (file.size > 5 * 1024 * 1024)
      return setError('Image must be under 5MB')
    setError('')
    setImageFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  return { imageFile, previewUrl, error, handleFileChange , setPreviewUrl }
}