import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const StoreContext = createContext(null)

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => read('shopora-cart', []))
  const [wishlist, setWishlist] = useState(() => read('shopora-wishlist', []))
  const [orders, setOrders] = useState(() => read('shopora-orders', []))

  useEffect(() => localStorage.setItem('shopora-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('shopora-wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => localStorage.setItem('shopora-orders', JSON.stringify(orders)), [orders])

  const addToCart = (product, quantity = 1, variant) => {
    setCart(prev => {
      const keyVariant = variant || product.variants?.[0] || 'Standard'
      const found = prev.find(item => item.id === product.id && item.variant === keyVariant)
      if (found) return prev.map(item => item === found ? { ...item, quantity: item.quantity + quantity } : item)
      return [...prev, { ...product, quantity, variant: keyVariant }]
    })
  }

  const updateQuantity = (id, variant, quantity) => {
    setCart(prev => quantity < 1 ? prev.filter(item => !(item.id === id && item.variant === variant)) : prev.map(item => item.id === id && item.variant === variant ? { ...item, quantity } : item))
  }

  const removeFromCart = (id, variant) => setCart(prev => prev.filter(item => !(item.id === id && item.variant === variant)))
  const clearCart = () => setCart([])
  const toggleWishlist = (product) => setWishlist(prev => prev.some(item => item.id === product.id) ? prev.filter(item => item.id !== product.id) : [...prev, product])
  const placeOrder = (order) => setOrders(prev => [order, ...prev])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const value = useMemo(() => ({ cart, wishlist, orders, cartCount, subtotal, addToCart, updateQuantity, removeFromCart, clearCart, toggleWishlist, placeOrder }), [cart, wishlist, orders, cartCount, subtotal])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() { return useContext(StoreContext) }
