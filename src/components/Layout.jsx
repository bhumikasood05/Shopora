import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Heart, Search, ShoppingBag, Menu, User, X, Minus, Plus, Trash2, ArrowRight, CheckCircle2, Info } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { FREE_DELIVERY_THRESHOLD, products } from '../data/products'
import { useStore } from '../store'
import QuickViewModal from './QuickViewModal'
import CompareBar from './CompareBar'

export default function Layout({ children }) {
  const {
    cart,
    cartCount,
    subtotal,
    discount,
    delivery,
    total,
    wishlist,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateQuantity,
    removeFromCart,
    toasts,
    dismissToast,
    showToast,
  } = useStore()

  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterDone, setNewsletterDone] = useState(false)
  const searchRef = useRef(null)

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products
      .filter(p => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q))
      .slice(0, 4)
  }, [query])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setCartDrawerOpen(false)
        setSearchFocused(false)
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [setCartDrawerOpen])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    document.body.style.overflow = cartDrawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [cartDrawerOpen])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    setSearchFocused(false)
    setOpen(false)
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop')
  }

  const handleNewsletter = (e) => {
    e.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())
    if (!valid) {
      showToast('Please enter a valid email address', 'error')
      return
    }
    setNewsletterDone(true)
    setNewsletterEmail('')
    showToast('Welcome to Shopora! Check your inbox for SHOPORA10.', 'success')
  }

  const freeShippingRemaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal)
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100))

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">Skip to content</a>

      <div className="announcement">
        Complimentary delivery on orders over ₹1,499
        <span><Link to="/shop">Discover the summer edit</Link></span>
      </div>

      <header className="header">
        <div className="header-inner">
          <button
            className="icon-button menu-button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>

          <Link to="/" className="brand">SHOPORA<span>·</span></Link>

          <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
            <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/shop" onClick={() => setOpen(false)}>Shop</NavLink>
            <NavLink to="/studio" onClick={() => setOpen(false)}>Bundle Studio</NavLink>
            <NavLink to="/concierge" onClick={() => setOpen(false)}>Gift Finder</NavLink>
            <NavLink to="/shop?category=Fashion" onClick={() => setOpen(false)}>Fashion</NavLink>
            <NavLink to="/shop?category=Electronics" onClick={() => setOpen(false)}>Tech</NavLink>
          </nav>

          <div className="search-wrap" ref={searchRef}>
            <form className="header-search" onSubmit={handleSearchSubmit} role="search">
              <Search size={17} aria-hidden="true" />
              <input
                name="q"
                value={query}
                onFocus={() => setSearchFocused(true)}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search for products"
                aria-label="Search products"
                autoComplete="off"
              />
              {query && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </form>

            {searchFocused && query.trim() && (
              <div className="search-dropdown" role="listbox" aria-label="Search suggestions">
                {suggestions.length > 0 ? (
                  <>
                    {suggestions.map(item => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        className="search-suggestion"
                        onClick={() => {
                          setSearchFocused(false)
                          setQuery('')
                        }}
                      >
                        <img src={item.image} alt="" />
                        <span>
                          <strong>{item.name}</strong>
                          <small>{item.category}</small>
                        </span>
                        <b>₹{item.price.toLocaleString('en-IN')}</b>
                      </Link>
                    ))}
                    <button type="button" className="search-view-all" onClick={handleSearchSubmit}>
                      View all results for “{query.trim()}” <ArrowRight size={14} />
                    </button>
                  </>
                ) : (
                  <p className="search-empty">No matching pieces found for “{query.trim()}”.</p>
                )}
              </div>
            )}
          </div>

          <div className="header-actions">
            <Link to="/account" className="icon-button desktop-only" aria-label="Account">
              <User />
            </Link>
            <Link to="/wishlist" className="icon-button" aria-label={`Wishlist (${wishlist.length} items)`}>
              <Heart />
              {wishlist.length > 0 && <b>{wishlist.length}</b>}
            </Link>
            <button
              type="button"
              className="icon-button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag />
              {cartCount > 0 && <b>{cartCount}</b>}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="footer">
        <div className="footer-main">
          <div>
            <Link to="/" className="brand footer-brand">SHOPORA<span>·</span></Link>
            <p>Thoughtfully curated goods for modern everyday living. Built with React, Vite, and accessible UI patterns.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/shop">All products</Link>
            <Link to="/studio">Bundle Studio</Link>
            <Link to="/concierge">Gift Concierge</Link>
            <Link to="/shop?category=Fashion">Fashion</Link>
          </div>
          <div>
            <h4>Help</h4>
            <Link to="/account">My account</Link>
            <Link to="/orders">My orders</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/cart">Shipping & returns</Link>
          </div>
          <div>
            <h4>Stay in the know</h4>
            <p>Get new arrivals and private offers. Use <strong>SHOPORA10</strong> for 10% off.</p>
            {newsletterDone ? (
              <p className="newsletter-success"><CheckCircle2 size={15} /> You're on the list!</p>
            ) : (
              <form className="newsletter" onSubmit={handleNewsletter} noValidate>
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Newsletter email address"
                />
                <button type="submit">Join</button>
              </form>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Shopora · Portfolio Prototype</span>
          <span>Privacy · Terms · Accessibility</span>
        </div>
      </footer>

      {/* Slide-over Cart Drawer */}
      {cartDrawerOpen && (
        <div className="drawer-backdrop" onClick={() => setCartDrawerOpen(false)} role="presentation">
          <aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag drawer"
            onClick={e => e.stopPropagation()}
          >
            <div className="drawer-head">
              <h2>Shopping bag <span>({cartCount})</span></h2>
              <button
                type="button"
                className="icon-button"
                onClick={() => setCartDrawerOpen(false)}
                aria-label="Close shopping bag"
              >
                <X />
              </button>
            </div>

            {cart.length > 0 && (
              <div className="drawer-shipping">
                <p>
                  {freeShippingRemaining === 0
                    ? 'You unlocked complimentary delivery!'
                    : `Add ₹${freeShippingRemaining.toLocaleString('en-IN')} more for free delivery`}
                </p>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${freeShippingProgress}%` }} />
                </div>
              </div>
            )}

            <div className="drawer-body">
              {cart.length === 0 ? (
                <div className="drawer-empty">
                  <ShoppingBag size={36} strokeWidth={1.3} />
                  <h3>Your bag is empty</h3>
                  <p>Explore curated everyday essentials to get started.</p>
                  <button
                    type="button"
                    className="button primary"
                    onClick={() => {
                      setCartDrawerOpen(false)
                      navigate('/shop')
                    }}
                  >
                    Explore shop
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div className="drawer-item" key={`${item.id}-${item.variant}`}>
                    <Link
                      to={`/product/${item.id}`}
                      onClick={() => setCartDrawerOpen(false)}
                    >
                      <img src={item.image} alt={item.name} />
                    </Link>
                    <div className="drawer-item-info">
                      <Link
                        to={`/product/${item.id}`}
                        onClick={() => setCartDrawerOpen(false)}
                      >
                        <h4>{item.name}</h4>
                      </Link>
                      <small>{item.variant}</small>
                      <div className="drawer-item-controls">
                        <div className="quantity tiny">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.variant, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.variant, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus />
                          </button>
                        </div>
                        <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="drawer-remove"
                      onClick={() => removeFromCart(item.id, item.variant)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="drawer-footer">
                <div className="drawer-totals">
                  <p><span>Subtotal</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></p>
                  {discount > 0 && (
                    <p className="discount"><span>Discount</span><strong>−₹{discount.toLocaleString('en-IN')}</strong></p>
                  )}
                  <p><span>Delivery</span><strong>{delivery === 0 ? 'Free' : `₹${delivery}`}</strong></p>
                  <p className="drawer-grand-total"><span>Total</span><strong>₹{total.toLocaleString('en-IN')}</strong></p>
                </div>
                <div className="drawer-actions">
                  <Link
                    to="/cart"
                    className="button outline"
                    onClick={() => setCartDrawerOpen(false)}
                  >
                    View bag
                  </Link>
                  <Link
                    to="/checkout"
                    className="button primary"
                    onClick={() => setCartDrawerOpen(false)}
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Quick View Modal & Side-by-Side Comparison */}
      <QuickViewModal />
      <CompareBar />

      {/* Toast Notification Stack */}
      <div className="toast-stack" aria-live="polite" aria-atomic="true">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast toast-${toast.tone}`} role="status">
            {toast.tone === 'success' ? <CheckCircle2 size={16} /> : <Info size={16} />}
            <span>{toast.message}</span>
            <button type="button" onClick={() => dismissToast(toast.id)} aria-label="Dismiss notification">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
