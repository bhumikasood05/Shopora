import { Minus, Plus, Trash2, Heart, ArrowLeft, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useStore } from '../store'

export default function Cart() {
  const { cart, subtotal, updateQuantity, removeFromCart, toggleWishlist } = useStore()
  const [coupon, setCoupon] = useState('')
  const [couponState, setCouponState] = useState('')
  const discount = couponState === 'valid' ? Math.round(subtotal * 0.1) : 0
  const delivery = subtotal >= 1499 || subtotal === 0 ? 0 : 99

  const applyCoupon = (e) => {
    e.preventDefault()
    setCouponState(coupon.trim().toUpperCase() === 'SHOPORA10' ? 'valid' : 'invalid')
  }

  if (!cart.length) return <div className="cart-page"><div className="empty-state large"><ShoppingIcon /><h1>Your bag is empty</h1><p>Discover pieces designed for your everyday.</p><Link to="/shop" className="button primary">Continue shopping</Link></div></div>

  return (
    <div className="cart-page">
      <div className="cart-heading"><span className="eyebrow">Your selection</span><h1>Shopping bag <small>{cart.length} {cart.length === 1 ? 'item' : 'items'}</small></h1></div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => <article className="cart-item" key={`${item.id}-${item.variant}`}>
            <Link to={`/product/${item.id}`}><img src={item.image} alt={item.name} /></Link>
            <div className="cart-item-main"><span>{item.category}</span><Link to={`/product/${item.id}`}><h3>{item.name}</h3></Link><p>Option: {item.variant}</p><div className="quantity small"><button onClick={() => updateQuantity(item.id,item.variant,item.quantity-1)}><Minus /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id,item.variant,item.quantity+1)}><Plus /></button></div></div>
            <div className="cart-item-end"><strong>₹{(item.price*item.quantity).toLocaleString('en-IN')}</strong><button onClick={() => toggleWishlist(item)}><Heart /> Save</button><button onClick={() => removeFromCart(item.id,item.variant)}><Trash2 /> Remove</button></div>
          </article>)}
          <Link to="/shop" className="continue-link"><ArrowLeft /> Continue shopping</Link>
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <form className="coupon-form" onSubmit={applyCoupon}><input value={coupon} onChange={e => {setCoupon(e.target.value);setCouponState('')}} placeholder="Coupon code" /><button>Apply</button></form>
          {couponState === 'valid' && <p className="coupon-feedback success">SHOPORA10 applied — 10% off</p>}
          {couponState === 'invalid' && <p className="coupon-feedback error">This code is not valid</p>}
          <div className="summary-lines"><p><span>Subtotal</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></p>{discount > 0 && <p className="discount"><span>Discount</span><strong>−₹{discount.toLocaleString('en-IN')}</strong></p>}<p><span>Delivery</span><strong>{delivery ? `₹${delivery}` : 'Free'}</strong></p></div>
          <div className="summary-total"><span>Total</span><strong>₹{(subtotal-discount+delivery).toLocaleString('en-IN')}</strong></div>
          <Link to="/checkout" className="button primary checkout-button"><Lock /> Proceed to checkout</Link>
          <p className="secure-note"><Lock /> Secure checkout · Demo payment</p>
        </aside>
      </div>
    </div>
  )
}

function ShoppingIcon() { return <div className="empty-icon">S</div> }
