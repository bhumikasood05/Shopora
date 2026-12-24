import { useMemo, useState } from 'react'
import { Check, Plus, Sparkles, ShoppingBag, ArrowRight, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../store'

const BUNDLE_THEMES = [
  {
    id: 'wfh',
    name: 'Focus Desk Setup',
    eyebrow: 'Work from home',
    description: 'Calm light, crisp audio, and tactile objects that turn any corner into a focused studio.',
    defaultIds: [2, 10, 11, 4],
    poolIds: [2, 6, 10, 11, 4, 8],
  },
  {
    id: 'weekend',
    name: 'Weekend Minimalist',
    eyebrow: 'Off-duty wardrobe',
    description: 'Breathable textures and carry-anywhere staples designed for slow Saturdays and city walks.',
    defaultIds: [1, 5, 7, 9],
    poolIds: [1, 5, 7, 9, 6, 2],
  },
  {
    id: 'ritual',
    name: 'Glow & Calm Ritual',
    eyebrow: 'Self-care edit',
    description: 'Hydrating formulas, warm glow, and soft textures for effortless daily resets.',
    defaultIds: [3, 12, 8, 10],
    poolIds: [3, 12, 8, 4, 10, 11],
  },
]

const BUNDLE_DISCOUNT_MIN = 3
const BUNDLE_DISCOUNT_RATE = 0.15

export default function Studio() {
  const { addToCart, applyCoupon, showToast } = useStore()
  const [themeId, setThemeId] = useState(BUNDLE_THEMES[0].id)
  const theme = BUNDLE_THEMES.find(t => t.id === themeId) || BUNDLE_THEMES[0]
  const [selectedIds, setSelectedIds] = useState(theme.defaultIds)

  const handleSelectTheme = (nextTheme) => {
    setThemeId(nextTheme.id)
    setSelectedIds(nextTheme.defaultIds)
  }

  const toggleItem = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const poolProducts = useMemo(
    () => theme.poolIds.map(id => products.find(p => p.id === id)).filter(Boolean),
    [theme]
  )

  const selectedProducts = useMemo(
    () => selectedIds.map(id => products.find(p => p.id === id)).filter(Boolean),
    [selectedIds]
  )

  const rawSubtotal = selectedProducts.reduce((sum, p) => sum + p.price, 0)
  const qualifiesForBundle = selectedProducts.length >= BUNDLE_DISCOUNT_MIN
  const bundleSavings = qualifiesForBundle ? Math.round(rawSubtotal * BUNDLE_DISCOUNT_RATE) : 0
  const bundleTotal = rawSubtotal - bundleSavings

  const addBundleToBag = () => {
    if (!selectedProducts.length) return
    selectedProducts.forEach((product, idx) => {
      addToCart(product, 1, product.variants?.[0], { openDrawer: idx === selectedProducts.length - 1 })
    })
    if (qualifiesForBundle) {
      applyCoupon('BUNDLE15')
      showToast(`${theme.name} added with 15% bundle savings (BUNDLE15)!`, 'success')
    } else {
      showToast(`Added ${selectedProducts.length} pieces from ${theme.name} to bag!`, 'success')
    }
  }

  return (
    <div className="studio-page">
      <header className="studio-hero">
        <span className="eyebrow"><Sparkles size={13} /> Interactive Look & Bundle Studio</span>
        <h1>Build your vibe,<br /><em>save up to 15%.</em></h1>
        <p>
          Pick a curated aesthetic, mix and match real Shopora pieces onto your live moodboard,
          and unlock automatic bundle pricing when you pair {BUNDLE_DISCOUNT_MIN}+ items.
        </p>

        <div className="studio-theme-tabs" role="tablist" aria-label="Curated bundle themes">
          {BUNDLE_THEMES.map(t => (
            <button
              type="button"
              role="tab"
              aria-selected={theme.id === t.id}
              key={t.id}
              className={theme.id === t.id ? 'theme-pill active' : 'theme-pill'}
              onClick={() => handleSelectTheme(t)}
            >
              <span>{t.eyebrow}</span>
              <strong>{t.name}</strong>
            </button>
          ))}
        </div>
      </header>

      <div className="studio-layout">
        {/* Visual Moodboard Canvas */}
        <section className="moodboard-panel" aria-label="Live bundle moodboard">
          <div className="moodboard-head">
            <div>
              <span className="eyebrow">{theme.eyebrow}</span>
              <h2>{theme.name}</h2>
              <p>{theme.description}</p>
            </div>
            <button
              type="button"
              className="clear-filters-link"
              onClick={() => setSelectedIds(theme.defaultIds)}
            >
              <RotateCcw size={13} /> Reset look
            </button>
          </div>

          {selectedProducts.length > 0 ? (
            <div className={`moodboard-grid count-${Math.min(selectedProducts.length, 4)}`}>
              {selectedProducts.map(item => (
                <article className="moodboard-card" key={item.id}>
                  <Link to={`/product/${item.id}`}>
                    <img src={item.image} alt={item.name} />
                  </Link>
                  <button
                    type="button"
                    className="moodboard-remove"
                    onClick={() => toggleItem(item.id)}
                    aria-label={`Remove ${item.name} from bundle`}
                  >
                    Remove
                  </button>
                  <div className="moodboard-caption">
                    <span>{item.category}</span>
                    <h3>{item.name}</h3>
                    <strong>₹{item.price.toLocaleString('en-IN')}</strong>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="moodboard-empty">
              <h3>Your moodboard is empty</h3>
              <p>Tap any item on the right to start curating your custom look.</p>
            </div>
          )}

          {/* Bundle Pricing Summary Bar */}
          <div className="bundle-summary-bar">
            <div className="bundle-pricing-meta">
              <div className="bundle-tier-pill">
                {qualifiesForBundle
                  ? <><Check size={13} /> 15% bundle savings unlocked ({selectedProducts.length} items)</>
                  : `Add ${BUNDLE_DISCOUNT_MIN - selectedProducts.length} more item${BUNDLE_DISCOUNT_MIN - selectedProducts.length === 1 ? '' : 's'} to unlock 15% off`}
              </div>
              <div className="bundle-numbers">
                <strong>₹{bundleTotal.toLocaleString('en-IN')}</strong>
                {bundleSavings > 0 && (
                  <>
                    <del>₹{rawSubtotal.toLocaleString('en-IN')}</del>
                    <span>Save ₹{bundleSavings.toLocaleString('en-IN')}</span>
                  </>
                )}
              </div>
            </div>
            <button
              type="button"
              className="button primary"
              disabled={selectedProducts.length === 0}
              onClick={addBundleToBag}
            >
              <ShoppingBag size={16} /> Add {selectedProducts.length} {selectedProducts.length === 1 ? 'item' : 'items'} to bag
            </button>
          </div>
        </section>

        {/* Mix & Match Picker */}
        <aside className="studio-picker" aria-label="Swap pieces in this bundle">
          <h3>Mix & match pieces</h3>
          <p className="picker-sub">Tap to add or remove items from your live moodboard.</p>
          <div className="picker-list">
            {poolProducts.map(item => {
              const active = selectedIds.includes(item.id)
              return (
                <button
                  type="button"
                  key={item.id}
                  className={active ? 'picker-item active' : 'picker-item'}
                  onClick={() => toggleItem(item.id)}
                  aria-pressed={active}
                >
                  <img src={item.image} alt={item.name} />
                  <span>
                    <small>{item.category}</small>
                    <strong>{item.name}</strong>
                    <b>₹{item.price.toLocaleString('en-IN')}</b>
                  </span>
                  <div className="picker-check">
                    {active ? <Check size={14} /> : <Plus size={14} />}
                  </div>
                </button>
              )
            })}
          </div>
          <Link to="/concierge" className="studio-cross-link">
            Not sure what to pick? Try our Gift Concierge <ArrowRight size={14} />
          </Link>
        </aside>
      </div>
    </div>
  )
}
