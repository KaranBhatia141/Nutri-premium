import { ProductVariant } from '@/lib/variants'

interface SizeSelectorProps {
  variants: ProductVariant[]
  selectedVariant: ProductVariant | null
  onSelect: (variant: ProductVariant) => void
}

export function SizeSelector({ variants, selectedVariant, onSelect }: SizeSelectorProps) {
  return (
    <div className="mb-8">
      <h3 className="font-semibold text-foreground mb-3">Select size</h3>
      <div className="flex gap-3">
        {variants.map((variant) => (
          <button
            key={variant.weight}
            onClick={() => onSelect(variant)}
            className={`flex-1 px-4 py-3 rounded-lg border text-sm font-medium transition-colors ${
              selectedVariant?.weight === variant.weight
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-border text-foreground hover:border-primary/50'
            }`}
          >
            <div>{variant.label}</div>
            <div className="text-xs mt-1 opacity-80">₹{variant.price}</div>
          </button>
        ))}
      </div>
    </div>
  )
}