import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Check, CreditCard, Landmark, Wallet, Lock } from 'lucide-react'
import { useStore } from '../store'

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [payment, setPayment] = useState('card')
  const [confirmed, setConfirmed] = useState(false)
  const [form, setForm] = useState({ name:'', email:'', phone:'', address:'', city:'', pin:'' })
  const { cart, subtotal, placeOrder, clearCart } = useStore()
  const navigate = useNavigate()
  const delivery = subtotal >= 1499 || subtotal === 0 ? 0 : 99
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const requiredFilled = form.name && form.email && form.phone
  const addressFilled = form.address && form.city && form.pin

  const confirm = () => {
    const order = { id: `SH${Date.now().toString().slice(-7)}`, date: new Date().toLocaleDateString('en-IN'), items: cart, total: subtotal+delivery, status: 'Confirmed' }
    placeOrder(order)
    clearCart()
    setConfirmed(true)
  }

  if (confirmed) return (
    <div className="confirmation"><div className="confirmation-mark"><Check /></div><span className="eyebrow">Order confirmed</span><h1>Thank you for shopping with Shopora.</h1><p>Your demo order is confirmed and will be with you soon.</p><div className="confirmation-actions"><button className="button primary" onClick={() => navigate('/orders')}>View my orders</button><Link to="/shop" className="button outline">Continue shopping</Link></div></div>
  )

  if (!cart.length) return <div className="empty-state large"><h1>No items to checkout</h1><p>Add a product to your bag before continuing.</p><Link to="/shop" className="button primary">Explore shop</Link></div>

  return (
    <div className="checkout-page">
      <div className="checkout-heading"><Link to="/" className="brand">SHOPORA<span>·</span></Link><div className="checkout-steps">{['Information','Address','Summary','Payment'].map((label,i) => <div className={step >= i+1 ? 'active' : ''} key={label}><b>{i+1}</b><span>{label}</span></div>)}</div><Lock /></div>
      <div className="checkout-layout">
        <section className="checkout-form">
          {step === 1 && <><span className="eyebrow">Step 1 of 4</span><h1>Contact information</h1><div className="form-grid"><label>Full name<input name="name" value={form.name} onChange={update} placeholder="Your name" /></label><label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" /></label><label className="full">Phone number<input name="phone" value={form.phone} onChange={update} placeholder="+91 98765 43210" /></label></div><button className="button primary" disabled={!requiredFilled} onClick={() => setStep(2)}>Continue to address</button></>}
          {step === 2 && <><span className="eyebrow">Step 2 of 4</span><h1>Delivery address</h1><div className="form-grid"><label className="full">Address<textarea name="address" value={form.address} onChange={update} placeholder="House / flat, street, area" /></label><label>City<input name="city" value={form.city} onChange={update} placeholder="City" /></label><label>PIN code<input name="pin" value={form.pin} onChange={update} placeholder="000000" /></label></div><div className="checkout-nav"><button className="button outline" onClick={() => setStep(1)}>Back</button><button className="button primary" disabled={!addressFilled} onClick={() => setStep(3)}>Continue to summary</button></div></>}
          {step === 3 && <><span className="eyebrow">Step 3 of 4</span><h1>Review your order</h1><div className="review-items">{cart.map(item => <div key={`${item.id}-${item.variant}`}><img src={item.image} alt={item.name} /><span><strong>{item.name}</strong><small>{item.variant} · Qty {item.quantity}</small></span><b>₹{(item.price*item.quantity).toLocaleString('en-IN')}</b></div>)}</div><div className="checkout-nav"><button className="button outline" onClick={() => setStep(2)}>Back</button><button className="button primary" onClick={() => setStep(4)}>Continue to payment</button></div></>}
          {step === 4 && <><span className="eyebrow">Step 4 of 4</span><h1>Payment method</h1><p className="demo-note">Demo checkout only. No real payment details are collected.</p><div className="payment-options">{[{id:'card',label:'Credit / debit card',icon:CreditCard},{id:'upi',label:'UPI',icon:Wallet},{id:'cod',label:'Cash on delivery',icon:Landmark}].map(option => {const Icon=option.icon;return <button className={payment===option.id?'active':''} onClick={() => setPayment(option.id)} key={option.id}><Icon /><span>{option.label}</span><b><Check /></b></button>})}</div><div className="checkout-nav"><button className="button outline" onClick={() => setStep(3)}>Back</button><button className="button primary" onClick={confirm}><Lock /> Confirm demo order</button></div></>}
        </section>
        <aside className="checkout-summary"><h2>Order summary</h2>{cart.map(item => <div className="summary-mini" key={`${item.id}-${item.variant}`}><img src={item.image} alt="" /><span><strong>{item.name}</strong><small>Qty {item.quantity}</small></span><b>₹{(item.price*item.quantity).toLocaleString('en-IN')}</b></div>)}<div className="summary-lines"><p><span>Subtotal</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></p><p><span>Delivery</span><strong>{delivery ? `₹${delivery}` : 'Free'}</strong></p></div><div className="summary-total"><span>Total</span><strong>₹{(subtotal+delivery).toLocaleString('en-IN')}</strong></div></aside>
      </div>
    </div>
  )
}
