import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react'
import { categories, products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All'
  const query = params.get('q') || ''
  const sort = params.get('sort') || 'featured'
  const maxPrice = Number(params.get('maxPrice')) || 7000
  const minRating = Number(params.get('rating')) || 0
  const [filtersOpen, setFiltersOpen] = useState(false)

  const updateParam = (key, value, defaultValue) => {
    const next = new URLSearchParams(params)
    if (value === defaultValue || value === '' || value === null) {
      next.delete(key)
    } else {
      next.set(key, String(value))
    }
    setParams(next)
  }

  const clearAllFilters = () => {
    setParams(new URLSearchParams())
  }

  const filtered = useMemo(() => {
    let result = products.filter(p =>
      (category === 'All' || p.category === category) &&
      p.price <= maxPrice &&
      p.rating >= minRating &&
      (!query || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(query.toLowerCase()))
    )
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    if (sort === 'discount') {
      result = [...result].sort(
        (a, b) => (1 - b.price / b.originalPrice) - (1 - a.price / a.originalPrice)
      )
    }
    return result
  }, [category, query, sort, maxPrice, minRating])

  const activeChips = []
  if (category !== 'All') activeChips.push({ label: category, onClear: () => updateParam('category', 'All', 'All') })
  if (query) activeChips.push({ label: `“${query}”`, onClear: () => updateParam('q', '', '') })
  if (maxPrice < 7000) activeChips.push({ label: `Up to ₹${maxPrice.toLocaleString('en-IN')}`, onClear: () => updateParam('maxPrice', 7000, 7000) })
  if (minRating > 0) activeChips.push({ label: `${minRating}+ stars`, onClear: () => updateParam('rating', 0, 0) })

  return (
    <div className="shop-page">
      <div className="shop-heading">
        <span className="eyebrow">Shopora collection</span>
        <h1>{query ? `Results for “${query}”` : category === 'All' ? 'All products' : category}</h1>
        <p>{filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'} thoughtfully selected</p>
      </div>

      <div className="shop-toolbar">
        <button
          type="button"
          className="filter-button"
          onClick={() => setFiltersOpen(!filtersOpen)}
          aria-expanded={filtersOpen}
        >
          <SlidersHorizontal /> Filters
        </button>

        {activeChips.length > 0 && (
          <div className="filter-chips" aria-label="Active filters">
            {activeChips.map(chip => (
              <button type="button" key={chip.label} className="filter-chip" onClick={chip.onClear}>
                {chip.label} <X size={12} />
              </button>
            ))}
            <button type="button" className="clear-filters-link" onClick={clearAllFilters}>
              Clear all
            </button>
          </div>
        )}

        <label className="sort-label">
          Sort by
          <select
            value={sort}
            onChange={e => updateParam('sort', e.target.value, 'featured')}
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="rating">Highest rated</option>
            <option value="discount">Biggest savings</option>
          </select>
          <ChevronDown aria-hidden="true" />
        </label>
      </div>

      <div className="shop-layout">
        <aside className={filtersOpen ? 'filters open' : 'filters'} aria-label="Product filters">
          <div className="filter-group">
            <h3>Category</h3>
            {['All', ...categories.map(c => c.name)].map(name => (
              <label key={name} className="checkbox-row">
                <input
                  type="radio"
                  name="category"
                  checked={category === name}
                  onChange={() => updateParam('category', name, 'All')}
                />
                <span>{name}</span>
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h3>Price range</h3>
            <input
              type="range"
              min="500"
              max="7000"
              step="500"
              value={maxPrice}
              onChange={e => updateParam('maxPrice', Number(e.target.value), 7000)}
              aria-label="Maximum price"
            />
            <div className="range-label">
              <span>₹500</span>
              <strong>Up to ₹{maxPrice.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          <div className="filter-group">
            <h3>Customer rating</h3>
            {[
              { value: 0, label: 'All ratings' },
              { value: 4.5, label: '4.5+ stars' },
              { value: 4, label: '4.0+ stars' },
            ].map(option => (
              <label className="checkbox-row" key={option.value}>
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === option.value}
                  onChange={() => updateParam('rating', option.value, 0)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>

          {activeChips.length > 0 && (
            <button type="button" className="button outline reset-filters-btn" onClick={clearAllFilters}>
              Reset filters
            </button>
          )}
        </aside>

        <div>
          {filtered.length > 0 ? (
            <div className="product-grid shop-grid">
              {filtered.map(product => <ProductCard product={product} key={product.id} />)}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No pieces found</h2>
              <p>Try another category, broaden your search, or reset your active filters.</p>
              <button type="button" className="button primary" onClick={clearAllFilters}>
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
