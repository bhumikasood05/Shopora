import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, Minus, Plus, Star, Truck, RotateCcw, ShieldCheck } from 'lucide-react'
import { products } from '../data/products'
import { useStore } from '../store'
import ProductCard from '../components/ProductCard'

export default function Product() {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id)) || products[0]
  const [variant, setVariant] = useState(product.variants[0])
  const [quantity, setQuantity] = useState(1)
  const [tab, setTab] = useState('Details')
  const { addToCart, wishlist, toggleWishlist } = useStore()
  const saved = wishlist.some(item => item.id === product.id)

  return (
    <div className="product-page">
      <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/shop">{product.category}</Link><span>/</span><span>{product.name}</span></div>
      <div className="product-detail">
        <div className="product-gallery"><div className="main-image"><img src={product.image} alt={product.name} /></div><div className="thumb-list"><button className="active"><img src={product.image} alt="" /></button><button><img src={product.image.replace('w=800','w=801')} alt="" /></button></div></div>
        <div className="product-summary">
          <span className="eyebrow">{product.category}</span><h1>{product.name}</h1>
          <div className="detail-rating"><span><Star fill="currentColor" /> {product.rating}</span><button>{product.reviews} reviews</button></div>
          <div className="detail-price"><strong>₹{product.price.toLocaleString('en-IN')}</strong><del>₹{product.originalPrice.toLocaleString('en-IN')}</del><b>{Math.round((1-product.price/product.originalPrice)*100)}% off</b></div>
          <p className="description">{product.description}</p>
          <div className="variant-section"><div className="variant-heading"><strong>Select option</strong><span>{variant}</span></div><div className="variants">{product.variants.map(v => <button className={variant === v ? 'active' : ''} onClick={() => setVariant(v)} key={v}>{v}</button>)}</div></div>
          <div className="purchase-row"><div className="quantity"><button onClick={() => setQuantity(q => Math.max(1, q-1))}><Minus /></button><span>{quantity}</span><button onClick={() => setQuantity(q => q+1)}><Plus /></button></div><button className="button primary" onClick={() => addToCart(product, quantity, variant)}>Add to cart</button><button className={saved ? 'heart-detail saved' : 'heart-detail'} onClick={() => toggleWishlist(product)}><Heart fill={saved ? 'currentColor' : 'none'} /></button></div>
          <Link to="/checkout" className="button buy-now" onClick={() => addToCart(product, quantity, variant)}>Buy now</Link>
          <div className="delivery-info"><div><Truck /><span><strong>Delivery</strong><small>Free by 28–30 Dec</small></span></div><div><RotateCcw /><span><strong>Returns</strong><small>30-day easy returns</small></span></div><div><ShieldCheck /><span><strong>Authenticity</strong><small>Quality guaranteed</small></span></div></div>
        </div>
      </div>
      <div className="product-tabs"><div>{['Details','Materials','Delivery & returns'].map(t => <button className={tab === t ? 'active' : ''} onClick={() => setTab(t)} key={t}>{t}</button>)}</div><p>{tab === 'Details' ? product.description : tab === 'Materials' ? 'Made with carefully selected, quality materials and finished for lasting everyday use.' : 'Free delivery over ₹1,499. Returns are accepted within 30 days in original condition.'}</p></div>
      <section className="section related"><div className="section-heading"><div><span className="eyebrow">You may also like</span><h2>Related pieces</h2></div></div><div className="product-grid">{products.filter(p => p.id !== product.id).slice(0,4).map(p => <ProductCard product={p} key={p.id} />)}</div></section>
    </div>
  )
}
