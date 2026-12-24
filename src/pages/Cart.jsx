import { Minus, Plus, Trash2, Heart, ArrowLeft, Lock, Tag, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { COUPONS, FREE_DELIVERY_THRESHOLD } from '../data/products'
import { useStore } from '../store'

export default function Cart() {
  const {
    cart,
    wishlist,
    subtotal,
    discount,
    delivery,
    total,
    activeCoupon,
    updateQuantity,
    removeFromCart,
    saveToWishlist,
    applyCoupon,
    removeCoupon,
  } = useStore()

  const [couponInput, setCouponInput] = useState('')
  const [feedback, setFeedback] = useState(null)

  const handleApplyCoupon = (e, presetCode) => {
    if (e) e.preventDefault()
    const code = presetCode ?? couponInput
    const result = applyCoupon(code)
    setFeedback(result)
    if (result.ok) setCouponInput('')
  }

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal)
  const progress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100))

  if (!cart.length) {
    return (
      <div className="cart-page">
        <div className="empty-state large">
          <div className="empty-icon">S</div>
          <h1>Your bag is empty</h1>
          <p>Discover pieces designed for your everyday.</p>
          <Link to="/shop" className="button primary">Continue shopping</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="cart-heading">
        <span className="eyebrow">Your selection</span>
        <h1>Shopping bag <small>{cart.reduce((s, i) => s + i.quantity, 0)} {cart.reduce((s, i) => s + i.quantity, 0) === 1 ? 'item' : 'items'}</small></h1>
      </div>

      <div className="shipping-progress-banner">
        <p>
          {remaining === 0
            ? 'You unlocked complimentary delivery on this order.'
            : `Add ₹${remaining.toLocaleString('en-IN')} more for complimentary delivery.`}
        </p>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => {
            const isSaved = wishlist.some(w => w.id === item.id)
            return (
              <article className="cart-item" key={`${item.id}-${item.variant}`}>
                <Link to={`/product/${item.id}`}>
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-main">
                  <span>{item.category}</span>
                  <Link to={`/product/${item.id}`}><h3>{item.name}</h3></Link>
                  <p>Option: {item.variant}</p>
                  <div className="quantity small">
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
                </div>
                <div className="cart-item-end">
                  <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
                  <button
                    type="button"
                    onClick={() => saveToWishlist(item)}
                    className={isSaved ? 'saved-label' : ''}
                  >
                    <Heart fill={isSaved ? 'currentColor' : 'none'} /> {isSaved ? 'Saved' : 'Save'}
                  </button>
                  <button type="button" onClick={() => removeFromCart(item.id, item.variant)}>
                    <Trash2 /> Remove
                  </button>
                </div>
              </article>
            )
          })}
          <Link to="/shop" className="continue-link"><ArrowLeft /> Continue shopping</Link>
        </div>

        <aside className="order-summary">
          <h2>Order summary</h2>

          {activeCoupon ? (
            <div className="active-coupon-pill">
              <span><Tag size={14} /> <strong>{activeCoupon.code}</strong> · {activeCoupon.label}</span>
              <button
                type="button"
                onClick={() => {
                  removeCoupon()
                  setFeedback(null)
                }}
                aria-label="Remove coupon"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <>
              <form className="coupon-form" onSubmit={handleApplyCoupon}>
                <input
                  value={couponInput}
                  onChange={e => {
                    setCouponInput(e.target.value)
                    setFeedback(null)
                  }}
                  placeholder="Coupon code"
                  aria-label="Coupon code"
                />
                <button type="submit">Apply</button>
              </form>
              <div className="coupon-hints">
                {Object.values(COUPONS).map(c => (
                  <button
                    type="button"
                    key={c.code}
                    className="coupon-chip"
                    onClick={() => handleApplyCoupon(null, c.code)}
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </>
          )}

          {feedback && (
            <p className={`coupon-feedback ${feedback.ok ? 'success' : 'error'}`}>
              {feedback.message}
            </p>
          )}

          <div className="summary-lines">
            <p><span>Subtotal</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></p>
            {discount > 0 && (
              <p className="discount">
                <span>Discount ({activeCoupon?.code})</span>
                <strong>−₹{discount.toLocaleString('en-IN')}</strong>
              </p>
            )}
            <p><span>Delivery</span><strong>{delivery ? `₹${delivery}` : 'Free'}</strong></p>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <strong>₹{total.toLocaleString('en-IN')}</strong>
          </div>
          <Link to="/checkout" className="button primary checkout-button">
            <Lock /> Proceed to checkout
          </Link>
          <p className="secure-note"><Lock /> Secure checkout · Demo payment only</p>
        </aside>
      </div>
    </div>
  )
}
