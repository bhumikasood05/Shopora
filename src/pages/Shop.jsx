import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, ChevronDown } from 'lucide-react'
import { categories, products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All'
  const query = params.get('q') || ''
  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(7000)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let result = products.filter(p =>
      (category === 'All' || p.category === category) &&
      p.price <= maxPrice &&
      (!query || `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()))
    )
    if (sort === 'low') result = [...result].sort((a,b) => a.price-b.price)
    if (sort === 'high') result = [...result].sort((a,b) => b.price-a.price)
    if (sort === 'rating') result = [...result].sort((a,b) => b.rating-a.rating)
    return result
  }, [category, query, sort, maxPrice])

  const setCategory = (value) => {
    const next = new URLSearchParams(params)
    if (value === 'All') next.delete('category')
    else next.set('category', value)
    setParams(next)
  }

  return (
    <div className="shop-page">
      <div className="shop-heading"><span className="eyebrow">Shopora collection</span><h1>{query ? `Results for “${query}”` : category === 'All' ? 'All products' : category}</h1><p>{filtered.length} thoughtfully selected pieces</p></div>
      <div className="shop-toolbar">
        <button className="filter-button" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal /> Filters</button>
        <label>Sort by <select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Highest rated</option></select><ChevronDown /></label>
      </div>
      <div className="shop-layout">
        <aside className={filtersOpen ? 'filters open' : 'filters'}>
          <div className="filter-group"><h3>Category</h3>{['All', ...categories.map(c => c.name)].map(name => <label key={name} className="checkbox-row"><input type="radio" name="category" checked={category === name} onChange={() => setCategory(name)} /><span>{name}</span></label>)}</div>
          <div className="filter-group"><h3>Price range</h3><input type="range" min="500" max="7000" step="500" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} /><div className="range-label"><span>₹500</span><strong>Up to ₹{maxPrice.toLocaleString('en-IN')}</strong></div></div>
          <div className="filter-group"><h3>Customer rating</h3>{[4, 3].map(rating => <label className="checkbox-row" key={rating}><input type="checkbox" /><span>{rating}+ stars</span></label>)}</div>
        </aside>
        <div className="product-grid shop-grid">{filtered.map(product => <ProductCard product={product} key={product.id} />)}</div>
      </div>
      {filtered.length === 0 && <div className="empty-state"><h2>No pieces found</h2><p>Try another category or adjust your price range.</p></div>}
    </div>
  )
}
