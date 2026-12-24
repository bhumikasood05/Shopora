import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { COUPONS, FREE_DELIVERY_THRESHOLD, STANDARD_DELIVERY_FEE, products } from './data/products'

const StoreContext = createContext(null)

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function hydrateItems(items) {
  if (!Array.isArray(items)) return []
  return items.map(item => {
    const latest = products.find(p => p.id === item.id)
    return latest ? { ...item, image: latest.image } : item
  })
}

const DEFAULT_PROFILE = {
  name: '',
  email: '',
  phone: '',
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => hydrateItems(read('shopora-cart', [])))
  const [wishlist, setWishlist] = useState(() => hydrateItems(read('shopora-wishlist', [])))
  const [orders, setOrders] = useState(() => {
    const saved = read('shopora-orders', [])
    return Array.isArray(saved)
      ? saved.map(order => ({ ...order, items: hydrateItems(order.items) }))
      : []
  })
  const [couponCode, setCouponCode] = useState(() => read('shopora-coupon', ''))
  const [profile, setProfile] = useState(() => read('shopora-profile', DEFAULT_PROFILE))
  const [addresses, setAddresses] = useState(() => read('shopora-addresses', []))
  const [reviewsByProduct, setReviewsByProduct] = useState(() => read('shopora-reviews', {}))
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [compareIds, setCompareIds] = useState([])
  const [compareOpen, setCompareOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  const toastTimers = useRef(new Map())

  useEffect(() => localStorage.setItem('shopora-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('shopora-wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => localStorage.setItem('shopora-orders', JSON.stringify(orders)), [orders])
  useEffect(() => localStorage.setItem('shopora-coupon', JSON.stringify(couponCode)), [couponCode])
  useEffect(() => localStorage.setItem('shopora-profile', JSON.stringify(profile)), [profile])
  useEffect(() => localStorage.setItem('shopora-addresses', JSON.stringify(addresses)), [addresses])
  useEffect(() => localStorage.setItem('shopora-reviews', JSON.stringify(reviewsByProduct)), [reviewsByProduct])

  useEffect(() => {
    const timers = toastTimers.current
    return () => {
      timers.forEach(timeoutId => clearTimeout(timeoutId))
      timers.clear()
    }
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
    const timer = toastTimers.current.get(id)
    if (timer) {
      clearTimeout(timer)
      toastTimers.current.delete(id)
    }
  }, [])

  const showToast = useCallback((message, tone = 'default') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts(prev => [...prev.slice(-2), { id, message, tone }])
    const timeoutId = setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
      toastTimers.current.delete(id)
    }, 3200)
    toastTimers.current.set(id, timeoutId)
  }, [])

  const addToCart = useCallback((product, quantity = 1, variant, { openDrawer = false } = {}) => {
    const keyVariant = variant || product.variants?.[0] || 'Standard'
    setCart(prev => {
      const found = prev.find(item => item.id === product.id && item.variant === keyVariant)
      if (found) {
        return prev.map(item =>
          item === found ? { ...item, quantity: Math.min(99, item.quantity + quantity) } : item
        )
      }
      return [...prev, { ...product, quantity, variant: keyVariant }]
    })
    showToast(`Added ${product.name} (${keyVariant}) to bag`, 'success')
    if (openDrawer) setCartDrawerOpen(true)
  }, [showToast])

  const updateQuantity = useCallback((id, variant, quantity) => {
    setCart(prev =>
      quantity < 1
        ? prev.filter(item => !(item.id === id && item.variant === variant))
        : prev.map(item =>
            item.id === id && item.variant === variant
              ? { ...item, quantity: Math.min(99, quantity) }
              : item
          )
    )
  }, [])

  const removeFromCart = useCallback((id, variant) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.variant === variant)))
    showToast('Item removed from bag')
  }, [showToast])

  const clearCart = useCallback(() => {
    setCart([])
    setCouponCode('')
  }, [])

  const toggleWishlist = useCallback((product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id)
      showToast(exists ? `Removed ${product.name} from wishlist` : `Saved ${product.name} to wishlist`)
      return exists ? prev.filter(item => item.id !== product.id) : [...prev, product]
    })
  }, [showToast])

  const saveToWishlist = useCallback((product) => {
    setWishlist(prev => {
      if (prev.some(item => item.id === product.id)) {
        showToast(`${product.name} is already in your wishlist`)
        return prev
      }
      showToast(`Saved ${product.name} to wishlist`, 'success')
      return [...prev, product]
    })
  }, [showToast])

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  )

  const activeCoupon = useMemo(() => {
    if (!couponCode) return null
    const candidate = COUPONS[couponCode]
    if (!candidate) return null
    if (subtotal < candidate.minOrder) return null
    return candidate
  }, [couponCode, subtotal])

  const discount = useMemo(() => {
    if (!activeCoupon) return 0
    if (activeCoupon.type === 'percent') return Math.round(subtotal * (activeCoupon.value / 100))
    return 0
  }, [activeCoupon, subtotal])

  const delivery = useMemo(() => {
    if (subtotal === 0) return 0
    if (activeCoupon?.type === 'freeship') return 0
    return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE
  }, [activeCoupon, subtotal])

  const total = useMemo(() => Math.max(0, subtotal - discount + delivery), [subtotal, discount, delivery])
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])

  const applyCoupon = useCallback((rawCode) => {
    const code = rawCode.trim().toUpperCase()
    if (!code) return { ok: false, message: 'Enter a coupon code to apply.' }
    const found = COUPONS[code]
    if (!found) return { ok: false, message: 'This code is not valid. Try SHOPORA10 or WELCOME20.' }
    if (subtotal < found.minOrder) {
      return {
        ok: false,
        message: `${found.code} requires a minimum order of ₹${found.minOrder.toLocaleString('en-IN')}.`,
      }
    }
    setCouponCode(found.code)
    showToast(`${found.code} applied — ${found.label}`, 'success')
    return { ok: true, message: `${found.code} applied — ${found.label}` }
  }, [subtotal, showToast])

  const removeCoupon = useCallback(() => {
    setCouponCode('')
    showToast('Coupon removed')
  }, [showToast])

  const placeOrder = useCallback((order) => {
    setOrders(prev => [order, ...prev])
    showToast(`Order #${order.id} confirmed!`, 'success')
  }, [showToast])

  const updateProfile = useCallback((nextProfile) => {
    setProfile(nextProfile)
    showToast('Profile updated', 'success')
  }, [showToast])

  const addAddress = useCallback((address) => {
    const item = { ...address, id: `addr-${Date.now()}` }
    setAddresses(prev => [item, ...prev])
    showToast('Delivery address saved', 'success')
  }, [showToast])

  const removeAddress = useCallback((id) => {
    setAddresses(prev => prev.filter(a => a.id !== id))
    showToast('Address removed')
  }, [showToast])

  const addProductReview = useCallback((productId, review) => {
    const entry = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    }
    setReviewsByProduct(prev => ({
      ...prev,
      [productId]: [entry, ...(prev[productId] || [])],
    }))
    showToast('Thank you for your review!', 'success')
  }, [showToast])

  const toggleCompare = useCallback((product) => {
    setCompareIds(prev => {
      if (prev.includes(product.id)) {
        showToast(`Removed ${product.name} from compare`)
        return prev.filter(id => id !== product.id)
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 products at once.', 'error')
        return prev
      }
      showToast(`Added ${product.name} to compare`, 'success')
      return [...prev, product.id]
    })
  }, [showToast])

  const clearCompare = useCallback(() => {
    setCompareIds([])
    setCompareOpen(false)
  }, [])

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      orders,
      couponCode,
      activeCoupon,
      profile,
      addresses,
      reviewsByProduct,
      cartDrawerOpen,
      setCartDrawerOpen,
      quickViewProduct,
      setQuickViewProduct,
      compareIds,
      compareOpen,
      setCompareOpen,
      toggleCompare,
      clearCompare,
      toasts,
      showToast,
      dismissToast,
      cartCount,
      subtotal,
      discount,
      delivery,
      total,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      saveToWishlist,
      applyCoupon,
      removeCoupon,
      placeOrder,
      updateProfile,
      addAddress,
      removeAddress,
      addProductReview,
    }),
    [
      cart,
      wishlist,
      orders,
      couponCode,
      activeCoupon,
      profile,
      addresses,
      reviewsByProduct,
      cartDrawerOpen,
      quickViewProduct,
      compareIds,
      compareOpen,
      toggleCompare,
      clearCompare,
      toasts,
      showToast,
      dismissToast,
      cartCount,
      subtotal,
      discount,
      delivery,
      total,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      saveToWishlist,
      applyCoupon,
      removeCoupon,
      placeOrder,
      updateProfile,
      addAddress,
      removeAddress,
      addProductReview,
    ]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  return useContext(StoreContext)
}
