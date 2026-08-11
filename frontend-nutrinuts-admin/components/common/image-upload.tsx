import { ImagePlus } from 'lucide-react'

interface ImageUploadProps {
  previewUrl: string
  imageFile: File | null
  isLoading: boolean
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function ImageUpload({
  previewUrl,
  imageFile,
  isLoading,
  onFileChange,
}: ImageUploadProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-foreground">
        Product image <span className="text-destructive">*</span>
      </label>
      <div className="flex items-start gap-4">
        <div className="w-28 h-28 rounded-lg border border-border bg-muted flex items-center justify-center overflow-hidden shrink-0">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <ImagePlus size={28} className="text-muted-foreground" />
          )}
        </div>
        <div className="flex flex-col gap-2 justify-center mt-2">
          <label
            htmlFor="image-upload"
            className={`cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background hover:bg-muted transition-colors text-sm font-medium text-foreground ${
              isLoading ? 'opacity-50 pointer-events-none' : ''
            }`}
          >
            <ImagePlus size={16} />
            {imageFile ? 'Change image' : 'Choose image'}
          </label>
          <input
            id="image-upload"
            type="file"
            accept="image/jpg,image/jpeg,image/png,image/webp"
            onChange={onFileChange}
            className="hidden"
          />
          {imageFile && (
            <p className="text-xs text-muted-foreground">{imageFile.name}</p>
          )}
          <p className="text-xs text-muted-foreground">
            JPG, PNG, WEBP — max 5MB
          </p>
        </div>
      </div>
    </div>
  )
}