import { useEffect, useMemo, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Heart, Minus, Plus, Star, Truck, RotateCcw, ShieldCheck, Check } from 'lucide-react'
import { products } from '../data/products'
import { useStore } from '../store'
import ProductCard from '../components/ProductCard'

export default function Product() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === Number(id))
  const [variant, setVariant] = useState(product?.variants[0] || '')
  const [quantity, setQuantity] = useState(1)
  const [tab, setTab] = useState('Details')
  const [activeView, setActiveView] = useState(0)
  const [reviewForm, setReviewForm] = useState({ author: '', rating: 5, title: '', body: '' })
  const [showReviewForm, setShowReviewForm] = useState(false)

  const { addToCart, wishlist, toggleWishlist, reviewsByProduct, addProductReview, showToast } = useStore()

  useEffect(() => {
    if (product) {
      setVariant(product.variants[0])
      setQuantity(1)
      setTab('Details')
      setActiveView(0)
      setShowReviewForm(false)
    }
  }, [id, product])

  const allReviews = useMemo(() => {
    if (!product) return []
    const userReviews = reviewsByProduct[product.id] || []
    return [...userReviews, ...(product.sampleReviews || [])]
  }, [product, reviewsByProduct])

  if (!product) {
    return (
      <div className="empty-state large">
        <div className="empty-icon">?</div>
        <span className="eyebrow">Product not found</span>
        <h1>We couldn’t find that piece.</h1>
        <p>It may have sold out or the link might be incorrect.</p>
        <Link to="/shop" className="button primary">Browse collection</Link>
      </div>
    )
  }

  const saved = wishlist.some(item => item.id === product.id)
  const discountPercent = Math.round((1 - product.price / product.originalPrice) * 100)
  const galleryViews = [
    { label: 'Studio front', style: {} },
    { label: 'Detail zoom', style: { transform: 'scale(1.18)' } },
    { label: 'Warm tone', style: { filter: 'sepia(0.14) contrast(1.03)' } },
  ]

  const submitReview = (e) => {
    e.preventDefault()
    if (!reviewForm.author.trim() || !reviewForm.body.trim()) {
      showToast('Please add your name and review message.', 'error')
      return
    }
    addProductReview(product.id, {
      author: reviewForm.author.trim(),
      rating: reviewForm.rating,
      title: reviewForm.title.trim() || 'Verified buyer review',
      body: reviewForm.body.trim(),
    })
    setReviewForm({ author: '', rating: 5, title: '', body: '' })
    setShowReviewForm(false)
  }

  const scrollToReviews = () => {
    document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="product-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
        <span>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-detail">
        <div className="product-gallery">
          <div className="main-image">
            <img src={product.image} alt={product.name} style={galleryViews[activeView].style} />
          </div>
          <div className="thumb-list" role="tablist" aria-label="Product gallery views">
            {galleryViews.map((view, idx) => (
              <button
                type="button"
                key={view.label}
                className={activeView === idx ? 'active' : ''}
                onClick={() => setActiveView(idx)}
                aria-label={`View ${view.label}`}
                aria-selected={activeView === idx}
                role="tab"
              >
                <img src={product.image} alt="" style={view.style} />
              </button>
            ))}
          </div>
        </div>

        <div className="product-summary">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="detail-rating">
            <span><Star fill="currentColor" aria-hidden="true" /> {product.rating}</span>
            <button type="button" onClick={scrollToReviews}>
              {product.reviews + (reviewsByProduct[product.id]?.length || 0)} reviews
            </button>
            <span className="stock-pill">
              <Check size={12} /> In stock ({product.stockCount} left)
            </span>
          </div>

          <div className="detail-price">
            <strong>₹{product.price.toLocaleString('en-IN')}</strong>
            {product.originalPrice > product.price && (
              <>
                <del>₹{product.originalPrice.toLocaleString('en-IN')}</del>
                <b>{discountPercent}% off</b>
              </>
            )}
          </div>

          <p className="description">{product.description}</p>

          {product.highlights && (
            <ul className="product-highlights">
              {product.highlights.map(item => (
                <li key={item}><Check size={14} /> {item}</li>
              ))}
            </ul>
          )}

          <div className="variant-section">
            <div className="variant-heading">
              <strong>Select option</strong>
              <span>{variant}</span>
            </div>
            <div className="variants" role="radiogroup" aria-label="Product options">
              {product.variants.map(v => (
                <button
                  type="button"
                  className={variant === v ? 'active' : ''}
                  onClick={() => setVariant(v)}
                  key={v}
                  aria-checked={variant === v}
                  role="radio"
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="purchase-row">
            <div className="quantity">
              <button
                type="button"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus />
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(q => Math.min(product.stockCount, q + 1))}
                aria-label="Increase quantity"
              >
                <Plus />
              </button>
            </div>
            <button
              type="button"
              className="button primary"
              onClick={() => addToCart(product, quantity, variant, { openDrawer: true })}
            >
              Add to bag
            </button>
            <button
              type="button"
              className={saved ? 'heart-detail saved' : 'heart-detail'}
              onClick={() => toggleWishlist(product)}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              aria-pressed={saved}
            >
              <Heart fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <button
            type="button"
            className="button buy-now"
            onClick={() => {
              addToCart(product, quantity, variant)
              navigate('/checkout')
            }}
          >
            Buy now
          </button>

          <Link to="/studio" className="product-bundle-callout">
            <span>Pair with 2 more pieces & save <strong>15%</strong> in Bundle Studio</span>
            <span aria-hidden="true">→</span>
          </Link>

          <div className="delivery-info">
            <div><Truck /><span><strong>Delivery</strong><small>Free over ₹1,499</small></span></div>
            <div><RotateCcw /><span><strong>Returns</strong><small>30-day easy returns</small></span></div>
            <div><ShieldCheck /><span><strong>Authenticity</strong><small>Quality guaranteed</small></span></div>
          </div>
        </div>
      </div>

      <div className="product-tabs">
        <div role="tablist" aria-label="Product information tabs">
          {['Details', 'Materials & care', 'Delivery & returns'].map(t => (
            <button
              type="button"
              role="tab"
              aria-selected={tab === t}
              className={tab === t ? 'active' : ''}
              onClick={() => setTab(t)}
              key={t}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="tab-panel" role="tabpanel">
          {tab === 'Details' && <p>{product.description}</p>}
          {tab === 'Materials & care' && (
            <p><strong>Materials:</strong> {product.materials}<br /><strong>Care:</strong> {product.care}</p>
          )}
          {tab === 'Delivery & returns' && (
            <p>Complimentary standard delivery on orders over ₹1,499 (₹99 below threshold). Returns and exchanges are accepted within 30 days in unused, original condition.</p>
          )}
        </div>
      </div>

      <section className="reviews-section" id="reviews-section">
        <div className="reviews-head">
          <div>
            <span className="eyebrow">Customer feedback</span>
            <h2>Reviews ({allReviews.length})</h2>
          </div>
          <button
            type="button"
            className="button outline"
            onClick={() => setShowReviewForm(s => !s)}
          >
            {showReviewForm ? 'Cancel' : 'Write a review'}
          </button>
        </div>

        {showReviewForm && (
          <form className="review-form" onSubmit={submitReview}>
            <div className="form-grid">
              <label>
                Your name
                <input
                  value={reviewForm.author}
                  onChange={e => setReviewForm(r => ({ ...r, author: e.target.value }))}
                  placeholder="e.g. Aisha K."
                />
              </label>
              <label>
                Rating
                <select
                  value={reviewForm.rating}
                  onChange={e => setReviewForm(r => ({ ...r, rating: Number(e.target.value) }))}
                >
                  {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} stars</option>)}
                </select>
              </label>
              <label className="full">
                Headline (optional)
                <input
                  value={reviewForm.title}
                  onChange={e => setReviewForm(r => ({ ...r, title: e.target.value }))}
                  placeholder="Sum up your experience"
                />
              </label>
              <label className="full">
                Review
                <textarea
                  value={reviewForm.body}
                  onChange={e => setReviewForm(r => ({ ...r, body: e.target.value }))}
                  placeholder="Share what you loved about quality, fit, or everyday use."
                />
              </label>
            </div>
            <button type="submit" className="button primary">Submit review</button>
          </form>
        )}

        <div className="review-list">
          {allReviews.map(rev => (
            <article className="review-card" key={rev.id}>
              <div className="review-card-top">
                <div className="rating-stars" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={13} fill={idx < rev.rating ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <small>{rev.date}</small>
              </div>
              <h3>{rev.title}</h3>
              <p>{rev.body}</p>
              <span className="review-author">— {rev.author}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section related">
        <div className="section-heading">
          <div>
            <span className="eyebrow">You may also like</span>
            <h2>Related pieces</h2>
          </div>
        </div>
        <div className="product-grid">
          {products.filter(p => p.id !== product.id).slice(0, 4).map(p => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
      </section>
    </div>
  )
}
