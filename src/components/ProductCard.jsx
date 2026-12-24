import { Check, Eye, Heart, Scale, Star } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart, setQuickViewProduct, compareIds, toggleCompare } = useStore()
  const [justAdded, setJustAdded] = useState(false)
  const saved = wishlist.some(item => item.id === product.id)
  const comparing = compareIds.includes(product.id)
  const discountPercent = product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0

  const handleQuickAdd = () => {
    addToCart(product, 1, product.variants?.[0], { openDrawer: true })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <div className="badge-stack">
          {product.badge && <span className="badge">{product.badge}</span>}
          {discountPercent > 0 && <span className="badge discount-badge">−{discountPercent}%</span>}
        </div>
        <div className="card-floating-actions">
          <button
            type="button"
            className={saved ? 'heart saved' : 'heart'}
            onClick={() => toggleWishlist(product)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={saved}
          >
            <Heart fill={saved ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="card-mini-btn"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            title="Quick view"
          >
            <Eye size={15} />
          </button>
          <button
            type="button"
            className={comparing ? 'card-mini-btn active' : 'card-mini-btn'}
            onClick={() => toggleCompare(product)}
            aria-label={comparing ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
            aria-pressed={comparing}
            title="Compare"
          >
            <Scale size={15} />
          </button>
        </div>
        <button
          type="button"
          className={justAdded ? 'quick-add added' : 'quick-add'}
          onClick={handleQuickAdd}
        >
          {justAdded ? <><Check size={14} /> Added to bag</> : 'Quick add'}
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
        <div className="rating" aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}>
          <Star size={14} fill="currentColor" aria-hidden="true" /> {product.rating} <span>({product.reviews})</span>
        </div>
        <div className="price">
          <strong>₹{product.price.toLocaleString('en-IN')}</strong>
          {product.originalPrice > product.price && <del>₹{product.originalPrice.toLocaleString('en-IN')}</del>}
        </div>
      </div>
    </article>
  )
}
