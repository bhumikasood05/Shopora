import { useEffect } from 'react'
import { Scale, Star, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../store'

export default function CompareBar() {
  const { compareIds, compareOpen, setCompareOpen, toggleCompare, clearCompare, addToCart } = useStore()
  const items = products.filter(p => compareIds.includes(p.id))

  useEffect(() => {
    if (!compareOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setCompareOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [compareOpen, setCompareOpen])

  if (!items.length) return null

  return (
    <>
      <div className="compare-bar" role="region" aria-label="Product comparison tray">
        <div className="compare-bar-items">
          <span className="compare-label"><Scale size={15} /> Compare ({items.length}/3)</span>
          {items.map(item => (
            <div className="compare-chip" key={item.id}>
              <img src={item.image} alt="" />
              <span>{item.name}</span>
              <button
                type="button"
                onClick={() => toggleCompare(item)}
                aria-label={`Remove ${item.name} from compare`}
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
        <div className="compare-bar-actions">
          <button type="button" className="clear-filters-link" onClick={clearCompare}>
            Clear
          </button>
          <button
            type="button"
            className="button primary compare-open-btn"
            disabled={items.length < 2}
            onClick={() => setCompareOpen(true)}
          >
            Compare side-by-side
          </button>
        </div>
      </div>

      {compareOpen && (
        <div className="modal-backdrop" onClick={() => setCompareOpen(false)} role="presentation">
          <div
            className="compare-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Compare products"
            onClick={e => e.stopPropagation()}
          >
            <div className="compare-modal-head">
              <div>
                <span className="eyebrow">Side-by-side</span>
                <h2>Compare products</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
              >
                <X />
              </button>
            </div>

            <div className="compare-table-wrap">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    {items.map(item => (
                      <th key={item.id}>
                        <Link to={`/product/${item.id}`} onClick={() => setCompareOpen(false)}>
                          <img src={item.image} alt={item.name} />
                          <strong>{item.name}</strong>
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Price</td>
                    {items.map(item => (
                      <td key={item.id}>
                        <strong>₹{item.price.toLocaleString('en-IN')}</strong>{' '}
                        {item.originalPrice > item.price && (
                          <del>₹{item.originalPrice.toLocaleString('en-IN')}</del>
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Savings</td>
                    {items.map(item => (
                      <td key={item.id}>
                        {Math.round((1 - item.price / item.originalPrice) * 100)}% off
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Category</td>
                    {items.map(item => <td key={item.id}>{item.category}</td>)}
                  </tr>
                  <tr>
                    <td>Rating</td>
                    {items.map(item => (
                      <td key={item.id}>
                        <span className="compare-rating"><Star size={13} fill="currentColor" /> {item.rating} ({item.reviews})</span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Options</td>
                    {items.map(item => <td key={item.id}>{item.variants.join(', ')}</td>)}
                  </tr>
                  <tr>
                    <td>Materials</td>
                    {items.map(item => <td key={item.id}>{item.materials}</td>)}
                  </tr>
                  <tr>
                    <td>Highlights</td>
                    {items.map(item => (
                      <td key={item.id}>
                        <ul className="compare-list">
                          {item.highlights?.map(h => <li key={h}>{h}</li>)}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Action</td>
                    {items.map(item => (
                      <td key={item.id}>
                        <button
                          type="button"
                          className="button primary compare-add-btn"
                          onClick={() => {
                            addToCart(item, 1, item.variants[0], { openDrawer: true })
                            setCompareOpen(false)
                          }}
                        >
                          Add to bag
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
