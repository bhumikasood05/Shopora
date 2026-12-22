import { Heart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore()
  const saved = wishlist.some(item => item.id === product.id)
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link>
        {product.badge && <span className="badge">{product.badge}</span>}
        <button className={saved ? 'heart saved' : 'heart'} onClick={() => toggleWishlist(product)} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><Heart fill={saved ? 'currentColor' : 'none'} /></button>
        <button className="quick-add" onClick={() => addToCart(product)}>Quick add</button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
        <div className="rating"><Star size={14} fill="currentColor" /> {product.rating} <span>({product.reviews})</span></div>
        <div className="price"><strong>₹{product.price.toLocaleString('en-IN')}</strong>{product.originalPrice > product.price && <del>₹{product.originalPrice.toLocaleString('en-IN')}</del>}</div>
      </div>
    </article>
  )
}
