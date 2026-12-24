import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Check, CreditCard, Landmark, Wallet, Lock } from 'lucide-react'
import { useStore } from '../store'

const PAYMENT_LABELS = {
  card: 'Credit / debit card',
  upi: 'UPI',
  cod: 'Cash on delivery',
}

export default function Checkout() {
  const {
    cart,
    subtotal,
    discount,
    delivery,
    total,
    activeCoupon,
    profile,
    addresses,
    placeOrder,
    clearCart,
  } = useStore()

  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [payment, setPayment] = useState('card')
  const [confirmedOrder, setConfirmedOrder] = useState(null)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    name: profile.name || '',
    email: profile.email || '',
    phone: profile.phone || '',
    address: addresses[0]?.street || '',
    city: addresses[0]?.city || '',
    pin: addresses[0]?.pin || '',
  })

  const update = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validateStep1 = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Full name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address'
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10) next.phone = 'Enter a valid 10-digit phone number'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const validateStep2 = () => {
    const next = {}
    if (!form.address.trim()) next.address = 'Delivery address is required'
    if (!form.city.trim()) next.city = 'City is required'
    if (!/^\d{6}$/.test(form.pin.trim())) next.pin = 'Enter a valid 6-digit PIN code'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const confirm = () => {
    const order = {
      id: `SH${Date.now().toString().slice(-7)}`,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      items: cart,
      subtotal,
      discount,
      couponCode: activeCoupon?.code || null,
      delivery,
      total,
      paymentMethod: PAYMENT_LABELS[payment],
      customer: { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() },
      shippingAddress: { address: form.address.trim(), city: form.city.trim(), pin: form.pin.trim() },
      status: 'Confirmed',
    }
    placeOrder(order)
    clearCart()
    setConfirmedOrder(order)
  }

  if (confirmedOrder) {
    return (
      <div className="confirmation">
        <div className="confirmation-mark"><Check /></div>
        <span className="eyebrow">Order #{confirmedOrder.id} confirmed</span>
        <h1>Thank you for shopping with Shopora.</h1>
        <p>
          Your demo order of <strong>₹{confirmedOrder.total.toLocaleString('en-IN')}</strong> via{' '}
          {confirmedOrder.paymentMethod} is confirmed and headed to {confirmedOrder.shippingAddress.city}.
        </p>
        <div className="confirmation-meta">
          <span>Placed: {confirmedOrder.date}</span>
          <span>•</span>
          <span>{confirmedOrder.items.reduce((s, i) => s + i.quantity, 0)} items</span>
          {confirmedOrder.couponCode && (
            <>
              <span>•</span>
              <span>Coupon: {confirmedOrder.couponCode}</span>
            </>
          )}
        </div>
        <div className="confirmation-actions">
          <button type="button" className="button primary" onClick={() => navigate('/orders')}>
            View my orders
          </button>
          <Link to="/shop" className="button outline">Continue shopping</Link>
        </div>
      </div>
    )
  }

  if (!cart.length) {
    return (
      <div className="empty-state large">
        <h1>No items to checkout</h1>
        <p>Add a product to your bag before continuing.</p>
        <Link to="/shop" className="button primary">Explore shop</Link>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="checkout-heading">
        <Link to="/" className="brand">SHOPORA<span>·</span></Link>
        <div className="checkout-steps">
          {['Information', 'Address', 'Summary', 'Payment'].map((label, i) => (
            <div className={step >= i + 1 ? 'active' : ''} key={label}>
              <b>{i + 1}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <Lock aria-hidden="true" />
      </div>

      <div className="checkout-layout">
        <section className="checkout-form">
          {step === 1 && (
            <>
              <span className="eyebrow">Step 1 of 4</span>
              <h1>Contact information</h1>
              <div className="form-grid">
                <label>
                  Full name
                  <input name="name" value={form.name} onChange={update} placeholder="Your name" />
                  {errors.name && <small className="field-error">{errors.name}</small>}
                </label>
                <label>
                  Email address
                  <input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" />
                  {errors.email && <small className="field-error">{errors.email}</small>}
                </label>
                <label className="full">
                  Phone number
                  <input name="phone" value={form.phone} onChange={update} placeholder="+91 98765 43210" />
                  {errors.phone && <small className="field-error">{errors.phone}</small>}
                </label>
              </div>
              <button
                type="button"
                className="button primary"
                onClick={() => validateStep1() && setStep(2)}
              >
                Continue to address
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <span className="eyebrow">Step 2 of 4</span>
              <h1>Delivery address</h1>
              {addresses.length > 0 && (
                <div className="saved-address-pills">
                  <span>Use saved:</span>
                  {addresses.map(addr => (
                    <button
                      type="button"
                      key={addr.id}
                      className="coupon-chip"
                      onClick={() => setForm(f => ({ ...f, address: addr.street, city: addr.city, pin: addr.pin }))}
                    >
                      {addr.label || addr.city}
                    </button>
                  ))}
                </div>
              )}
              <div className="form-grid">
                <label className="full">
                  Address
                  <textarea name="address" value={form.address} onChange={update} placeholder="House / flat, street, area" />
                  {errors.address && <small className="field-error">{errors.address}</small>}
                </label>
                <label>
                  City
                  <input name="city" value={form.city} onChange={update} placeholder="City" />
                  {errors.city && <small className="field-error">{errors.city}</small>}
                </label>
                <label>
                  PIN code
                  <input name="pin" value={form.pin} onChange={update} placeholder="000000" maxLength={6} />
                  {errors.pin && <small className="field-error">{errors.pin}</small>}
                </label>
              </div>
              <div className="checkout-nav">
                <button type="button" className="button outline" onClick={() => setStep(1)}>Back</button>
                <button
                  type="button"
                  className="button primary"
                  onClick={() => validateStep2() && setStep(3)}
                >
                  Continue to summary
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <span className="eyebrow">Step 3 of 4</span>
              <h1>Review your order</h1>
              <div className="review-meta-card">
                <div><strong>Deliver to</strong><p>{form.name} · {form.phone}<br />{form.address}, {form.city} — {form.pin}</p></div>
                <button type="button" className="link-inline" onClick={() => setStep(2)}>Edit</button>
              </div>
              <div className="review-items">
                {cart.map(item => (
                  <div key={`${item.id}-${item.variant}`}>
                    <img src={item.image} alt={item.name} />
                    <span>
                      <strong>{item.name}</strong>
                      <small>{item.variant} · Qty {item.quantity}</small>
                    </span>
                    <b>₹{(item.price * item.quantity).toLocaleString('en-IN')}</b>
                  </div>
                ))}
              </div>
              <div className="checkout-nav">
                <button type="button" className="button outline" onClick={() => setStep(2)}>Back</button>
                <button type="button" className="button primary" onClick={() => setStep(4)}>Continue to payment</button>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <span className="eyebrow">Step 4 of 4</span>
              <h1>Payment method</h1>
              <p className="demo-note">Demo checkout only. No real payment details are collected or processed.</p>
              <div className="payment-options">
                {[
                  { id: 'card', label: 'Credit / debit card', icon: CreditCard },
                  { id: 'upi', label: 'UPI', icon: Wallet },
                  { id: 'cod', label: 'Cash on delivery', icon: Landmark },
                ].map(option => {
                  const Icon = option.icon
                  return (
                    <button
                      type="button"
                      className={payment === option.id ? 'active' : ''}
                      onClick={() => setPayment(option.id)}
                      key={option.id}
                    >
                      <Icon />
                      <span>{option.label}</span>
                      <b><Check /></b>
                    </button>
                  )
                })}
              </div>
              <div className="checkout-nav">
                <button type="button" className="button outline" onClick={() => setStep(3)}>Back</button>
                <button type="button" className="button primary" onClick={confirm}>
                  <Lock /> Confirm demo order · ₹{total.toLocaleString('en-IN')}
                </button>
              </div>
            </>
          )}
        </section>

        <aside className="checkout-summary">
          <h2>Order summary</h2>
          {cart.map(item => (
            <div className="summary-mini" key={`${item.id}-${item.variant}`}>
              <img src={item.image} alt="" />
              <span>
                <strong>{item.name}</strong>
                <small>{item.variant} · Qty {item.quantity}</small>
              </span>
              <b>₹{(item.price * item.quantity).toLocaleString('en-IN')}</b>
            </div>
          ))}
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
        </aside>
      </div>
    </div>
  )
}
