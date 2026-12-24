import { ArrowRight, Truck, RotateCcw, ShieldCheck, Headphones } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories, products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">The summer collection · 2026</span>
          <h1>Everyday pieces,<br /><em>beautifully considered.</em></h1>
          <p>Discover thoughtful styles and modern essentials curated for the way you live.</p>
          <Link to="/shop" className="button primary">Shop the collection <ArrowRight /></Link>
        </div>
        <div className="hero-image"><img src="/images/hero-editorial.jpg" alt="Curated fashion, beauty, electronics, and home collection" /><div className="hero-note"><span>01</span><p>New season<br />essentials</p></div></div>
      </section>
      <section className="benefits">
        <div><Truck /><span><strong>Free delivery</strong><small>On orders over ₹1,499</small></span></div>
        <div><RotateCcw /><span><strong>Easy returns</strong><small>30-day return window</small></span></div>
        <div><ShieldCheck /><span><strong>Secure checkout</strong><small>Protected payments</small></span></div>
        <div><Headphones /><span><strong>Here to help</strong><small>Support 7 days a week</small></span></div>
      </section>
      <section className="section category-section">
        <div className="section-heading"><div><span className="eyebrow">Find your category</span><h2>Shop by collection</h2></div><Link to="/shop">Explore all <ArrowRight /></Link></div>
        <div className="category-grid">{categories.map(category => <Link className="category-card" to={`/shop?category=${encodeURIComponent(category.name)}`} key={category.name}><img src={category.image} alt={category.name} /><div><span>{category.icon}</span><h3>{category.name}</h3><p>{category.count} {category.count === 1 ? 'product' : 'products'}</p></div></Link>)}</div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">Curated for you</span><h2>Most loved</h2></div><Link to="/shop">View all <ArrowRight /></Link></div>
        <div className="product-grid">{products.slice(0, 4).map(product => <ProductCard product={product} key={product.id} />)}</div>
      </section>
      <section className="editorial">
        <img src="/images/product-3.jpg" alt="Petal Hydrating Serum beauty ritual" />
        <div><span className="eyebrow">The beauty edit</span><h2>Small rituals.<br />Visible glow.</h2><p>Clean formulas and considered essentials for a calm, effective daily routine.</p><Link to="/shop?category=Beauty" className="text-link">Explore beauty <ArrowRight /></Link></div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">Fresh arrivals</span><h2>New this week</h2></div><Link to="/shop">View all {products.length} pieces <ArrowRight /></Link></div>
        <div className="product-grid">{products.slice(4, 12).map(product => <ProductCard product={product} key={product.id} />)}</div>
      </section>
      <section className="signature-features">
        <div className="sig-card sig-dark">
          <span className="eyebrow">Signature feature 01</span>
          <h2>Interactive Bundle Studio</h2>
          <p>Mix & match real pieces onto a live moodboard and unlock automatic 15% savings when you pair 3 or more items.</p>
          <Link to="/studio" className="button sig-btn">Open Bundle Studio <ArrowRight /></Link>
        </div>
        <div className="sig-card sig-cream">
          <span className="eyebrow">Signature feature 02</span>
          <h2>Smart Gift & Budget Concierge</h2>
          <p>Skip endless scrolling. Answer 3 quick taps and our transparent scoring engine ranks your top matches with clear reasons.</p>
          <Link to="/concierge" className="button primary">Find my perfect pick <ArrowRight /></Link>
        </div>
      </section>
    </>
  )
}
