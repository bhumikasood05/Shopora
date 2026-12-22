import { Link, NavLink } from 'react-router-dom'
import { Heart, Search, ShoppingBag, Menu, User, X } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../store'

export default function Layout({ children }) {
  const { cartCount, wishlist } = useStore()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  return (
    <div className="app-shell">
      <div className="announcement">Complimentary delivery on orders over ₹1,499 <span>Discover the summer edit</span></div>
      <header className="header">
        <div className="header-inner">
          <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label="Open menu">{open ? <X /> : <Menu />}</button>
          <Link to="/" className="brand">SHOPORA<span>·</span></Link>
          <nav className={open ? 'nav open' : 'nav'}>
            <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/shop" onClick={() => setOpen(false)}>Shop</NavLink>
            <NavLink to="/shop?category=Fashion" onClick={() => setOpen(false)}>Fashion</NavLink>
            <NavLink to="/shop?category=Electronics" onClick={() => setOpen(false)}>Electronics</NavLink>
            <NavLink to="/shop?category=Beauty" onClick={() => setOpen(false)}>Beauty</NavLink>
            <NavLink to="/shop?category=Home%20%26%20Living" onClick={() => setOpen(false)}>Home</NavLink>
          </nav>
          <form className="header-search" action="/shop" method="get">
            <Search size={17} />
            <input name="q" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search for products" aria-label="Search products" />
          </form>
          <div className="header-actions">
            <Link to="/account" className="icon-button desktop-only" aria-label="Account"><User /></Link>
            <Link to="/wishlist" className="icon-button" aria-label="Wishlist"><Heart />{wishlist.length > 0 && <b>{wishlist.length}</b>}</Link>
            <Link to="/cart" className="icon-button" aria-label="Cart"><ShoppingBag />{cartCount > 0 && <b>{cartCount}</b>}</Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="footer-main">
          <div><Link to="/" className="brand footer-brand">SHOPORA<span>·</span></Link><p>Thoughtfully curated goods for modern everyday living.</p></div>
          <div><h4>Explore</h4><Link to="/shop">All products</Link><Link to="/shop?category=Fashion">Fashion</Link><Link to="/shop?category=Beauty">Beauty</Link></div>
          <div><h4>Help</h4><Link to="/account">My account</Link><Link to="/orders">My orders</Link><Link to="/cart">Shipping & returns</Link></div>
          <div><h4>Stay in the know</h4><p>Get new arrivals and private offers.</p><form className="newsletter" onSubmit={e => e.preventDefault()}><input type="email" placeholder="Email address" /><button>Join</button></form></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Shopora</span><span>Privacy · Terms · Accessibility</span></div>
      </footer>
    </div>
  )
}
