import { useState } from 'react'
import { Product } from '@/lib/api/products'
import { ProductVariant } from '@/lib/variants'

export function useCart() {
  const [isAddedToCart, setIsAddedToCart] = useState(false)

  function addToCart(product: Product, selectedVariant: ProductVariant, quantity: number) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const cartKey = `${product.id}-${selectedVariant.weight}`
    const existing = cart.find((item: any) => item.id === cartKey)
    if (existing) {
      existing.quantity += quantity
    } else {
      cart.push({
        id: cartKey,
        productId: product.id,
        name: `${product.name} (${selectedVariant.weight})`,
        price: selectedVariant.price,
        weight: selectedVariant.weight,
        quantity,
        image: product.image,
      })
    }
    localStorage.setItem('cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('cart-updated'))
    setIsAddedToCart(true)
    setTimeout(() => setIsAddedToCart(false), 2000)
  }

  function addSimpleToCart(product: Product, quantity: number = 1) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existing = cart.find((item: any) => item.id === product.id)
    if (existing) existing.quantity += quantity
    else cart.push({ id: product.id, name: product.name, price: product.price, quantity, image: product.image })
    localStorage.setItem('cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('cart-updated'))
  }

  return { addToCart, addSimpleToCart, isAddedToCart }
}