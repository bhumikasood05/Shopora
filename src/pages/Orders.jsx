import { Package, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'

export default function Orders() {
  const { orders } = useStore()
  return (
    <div className="account-page"><aside className="account-nav"><h2>My Shopora</h2><Link to="/account">Account</Link><Link to="/orders" className="active">My orders</Link><Link to="/wishlist">Wishlist</Link></aside><main className="account-content"><span className="eyebrow">Order history</span><h1>My orders</h1>{orders.length ? orders.map(order => <article className="order-card" key={order.id}><div className="order-card-head"><div><span>Order</span><strong>#{order.id}</strong></div><div><span>Placed</span><strong>{order.date}</strong></div><div><span>Total</span><strong>₹{order.total.toLocaleString('en-IN')}</strong></div><b>{order.status}</b></div><div className="order-products">{order.items.map(item => <div key={`${item.id}-${item.variant}`}><img src={item.image} alt={item.name} /><span><strong>{item.name}</strong><small>{item.variant} · Qty {item.quantity}</small></span></div>)}</div></article>) : <div className="empty-state"><Package /><h2>No orders yet</h2><p>When you place an order, it will appear here.</p><Link to="/shop" className="text-link">Start shopping <ArrowRight /></Link></div>}</main></div>
  )
}
