import { useEffect, useState } from 'react'
import { Check, Heart, Minus, Plus, Star, X, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'

export default function QuickViewModal() {
  const { quickViewProduct: product, setQuickViewProduct, addToCart, wishlist, toggleWishlist } = useStore()
  const [variant, setVariant] = useState('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (product) {
      setVariant(product.variants?.[0] || 'Standard')
      setQuantity(1)
    }
  }, [product])

  useEffect(() => {
    if (!product) return
    const onKey = (e) => {
      if (e.key === 'Escape') setQuickViewProduct(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [product, setQuickViewProduct])

  if (!product) return null

  const saved = wishlist.some(item => item.id === product.id)
  const discountPercent = product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0

  return (
    <div
      className="modal-backdrop"
      onClick={() => setQuickViewProduct(null)}
      role="presentation"
    >
      <div
        className="quick-view-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
        onClick={e => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
        >
          <X size={20} />
        </button>

        <div className="qv-media">
          <img src={product.image} alt={product.name} />
          {discountPercent > 0 && <span className="badge discount-badge qv-badge">−{discountPercent}%</span>}
        </div>

        <div className="qv-body">
          <span className="eyebrow">{product.category}</span>
          <h2>{product.name}</h2>

          <div className="detail-rating">
            <span><Star fill="currentColor" aria-hidden="true" /> {product.rating}</span>
            <small>{product.reviews} reviews</small>
            <span className="stock-pill"><Check size={12} /> In stock</span>
          </div>

          <div className="detail-price qv-price">
            <strong>₹{product.price.toLocaleString('en-IN')}</strong>
            {product.originalPrice > product.price && (
              <>
                <del>₹{product.originalPrice.toLocaleString('en-IN')}</del>
                <b>Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}</b>
              </>
            )}
          </div>

          <p className="qv-desc">{product.description}</p>

          {product.highlights && (
            <ul className="product-highlights qv-highlights">
              {product.highlights.map(item => (
                <li key={item}><Check size={13} /> {item}</li>
              ))}
            </ul>
          )}

          <div className="variant-section qv-variants">
            <div className="variant-heading">
              <strong>Select option</strong>
              <span>{variant}</span>
            </div>
            <div className="variants">
              {product.variants.map(v => (
                <button
                  type="button"
                  key={v}
                  className={variant === v ? 'active' : ''}
                  onClick={() => setVariant(v)}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="purchase-row qv-actions">
            <div className="quantity">
              <button
                type="button"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(q => Math.min(product.stockCount || 10, q + 1))}
                aria-label="Increase quantity"
              >
                <Plus />
              </button>
            </div>
            <button
              type="button"
              className="button primary"
              onClick={() => {
                addToCart(product, quantity, variant, { openDrawer: true })
                setQuickViewProduct(null)
              }}
            >
              Add to bag
            </button>
            <button
              type="button"
              className={saved ? 'heart-detail saved' : 'heart-detail'}
              onClick={() => toggleWishlist(product)}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            >
              <Heart fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="qv-full-link"
            onClick={() => setQuickViewProduct(null)}
          >
            View full product details & reviews <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}
