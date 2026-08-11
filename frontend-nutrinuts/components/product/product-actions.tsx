import { Minus, Plus, Heart, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ProductActionsProps {
  quantity: number
  isAddedToCart: boolean
  isFavorited: boolean
  onQuantityChange: (qty: number) => void
  onAddToCart: () => void
  onFavorite: () => void
}

export function ProductActions({ quantity, isAddedToCart, isFavorited, onQuantityChange, onAddToCart, onFavorite }: ProductActionsProps) {
  return (
    <div className="flex gap-4 mb-8">
      <div className="flex items-center gap-3 border border-border rounded-lg p-3">
        <button onClick={() => onQuantityChange(Math.max(1, quantity - 1))} className="p-1 hover:bg-muted rounded transition-colors">
          <Minus size={16} className="text-foreground" />
        </button>
        <span className="text-foreground font-medium w-8 text-center">{quantity}</span>
        <button onClick={() => onQuantityChange(quantity + 1)} className="p-1 hover:bg-muted rounded transition-colors">
          <Plus size={16} className="text-foreground" />
        </button>
      </div>

      <Button
        onClick={onAddToCart}
        className={`flex-1 bg-primary hover:bg-primary/90 text-primary-foreground transition-all ${isAddedToCart ? 'ring-2 ring-primary/50' : ''}`}
      >
        {isAddedToCart ? '✓ Added to Cart' : 'Add to Cart'}
      </Button>

      <button
        onClick={onFavorite}
        className={`p-3 border rounded-lg transition-colors ${isFavorited ? 'bg-accent text-accent-foreground border-accent' : 'border-border text-foreground hover:bg-muted'}`}
      >
        <Heart size={20} fill={isFavorited ? 'currentColor' : 'none'} />
      </button>

      <button className="p-3 border border-border rounded-lg text-foreground hover:bg-muted transition-colors">
        <Share2 size={20} />
      </button>
    </div>
  )
}