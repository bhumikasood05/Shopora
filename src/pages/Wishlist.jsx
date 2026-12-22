import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import ProductCard from '../components/ProductCard'

export default function Wishlist() {
  const { wishlist } = useStore()
  return (
    <div className="wishlist-page">
      <div className="shop-heading"><span className="eyebrow">Saved pieces</span><h1>Your wishlist</h1><p>{wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved</p></div>
      {wishlist.length ? <div className="product-grid wishlist-grid">{wishlist.map(product => <ProductCard product={product} key={product.id} />)}</div> : <div className="empty-state large"><Heart /><h2>No saved pieces yet</h2><p>Tap the heart on a product to save it here.</p><Link to="/shop" className="button primary">Discover products</Link></div>}
    </div>
  )
}
