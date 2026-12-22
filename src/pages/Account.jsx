import { User, Package, Heart, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'

export default function Account() {
  const { orders, wishlist } = useStore()
  return (
    <div className="account-page"><aside className="account-nav"><h2>My Shopora</h2><Link to="/account" className="active">Account</Link><Link to="/orders">My orders</Link><Link to="/wishlist">Wishlist</Link></aside><main className="account-content"><span className="eyebrow">My account</span><h1>Welcome back</h1><div className="account-cards"><Link to="/orders"><Package /><span><strong>My orders</strong><small>{orders.length} orders</small></span></Link><Link to="/wishlist"><Heart /><span><strong>Wishlist</strong><small>{wishlist.length} saved pieces</small></span></Link><div><MapPin /><span><strong>Addresses</strong><small>Manage delivery details</small></span></div><div><User /><span><strong>Profile</strong><small>Personal information</small></span></div></div></main></div>
  )
}
