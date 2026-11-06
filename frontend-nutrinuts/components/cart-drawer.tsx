'use client'

import { X, Plus, Minus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
}

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  cartCount: number
  setCartCount: (count: number) => void
}

export function CartDrawer({ isOpen, onClose, cartCount, setCartCount }: CartDrawerProps) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('cart')
    if (saved) {
      setItems(JSON.parse(saved))
    }
  }, [isOpen])

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id)
      return
    }
    const updated = items.map(item =>
      item.id === id ? { ...item, quantity } : item
    )
    setItems(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
    const total = updated.reduce((sum, item) => sum + item.quantity, 0)
    setCartCount(total)
  }

  const removeItem = (id: string) => {
    const updated = items.filter(item => item.id !== id)
    setItems(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
    window.dispatchEvent(new Event('cart-updated'))
    const total = updated.reduce((sum, item) => sum + item.quantity, 0)
    setCartCount(total)
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-50"
          onClick={onClose}
        />
      )}

      {/* Drawer — full-screen on mobile, capped at md on larger screens */}
      <div
        className={`fixed right-0 top-0 h-full w-full sm:max-w-md bg-background border-l border-border shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-4 sm:p-6 border-b border-border">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-foreground">Shopping Cart</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-full transition-colors"
              aria-label="Close cart"
            >
              <X size={20} className="text-foreground" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-4 py-4 sm:p-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <X size={32} className="text-muted-foreground" />
                </div>
                <p className="text-foreground font-medium mb-2">Your cart is empty</p>
                <p className="text-muted-foreground text-sm mb-4">Add some nuts to get started!</p>
                <Button onClick={onClose} variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  Start Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map(item => (
                  <div key={item.id} className="flex gap-3 sm:gap-4 pb-4 border-b border-border">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground text-sm truncate">{item.name}</h3>
                      <p className="text-primary font-semibold mt-1">₹{item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-2 mt-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} className="text-foreground" />
                        </button>
                        <span className="text-foreground text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} className="text-foreground" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} className="text-destructive" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="px-4 py-4 sm:p-6 border-t border-border space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (10%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-foreground font-semibold text-base pt-2 border-t border-border">
                  <span>Total</span>
                  <span className="text-primary">₹{total.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/checkout" className="block w-full" onClick={onClose}>
                <Button className="w-full h-12 text-base bg-primary hover:bg-primary/90 text-primary-foreground">
                  Checkout
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
