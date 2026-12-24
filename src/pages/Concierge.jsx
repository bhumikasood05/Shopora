import { useMemo, useState } from 'react'
import { ArrowRight, Check, RotateCcw, Scale, ShoppingBag, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../store'

const RECIPIENTS = [
  { id: 'myself', label: 'For myself', sub: 'Everyday upgrades & essentials' },
  { id: 'friend', label: 'For a friend', sub: 'Thoughtful & universally loved' },
  { id: 'partner', label: 'For a partner', sub: 'Elevated, personal keepsakes' },
  { id: 'workspace', label: 'For my desk / home', sub: 'Calm lighting, sound & decor' },
]

const VIBES = [
  { id: 'minimal', label: 'Minimal & timeless', categories: ['Fashion', 'Home & Living'], keywords: ['minimal', 'linen', 'ceramic', 'leather', 'clean'] },
  { id: 'tech', label: 'Smart & functional', categories: ['Electronics'], keywords: ['wireless', 'smart', 'gps', 'battery', 'sound', 'bluetooth', 'lamp'] },
  { id: 'cozy', label: 'Cozy & calming', categories: ['Home & Living', 'Beauty'], keywords: ['cozy', 'bouclé', 'calm', 'botanical', 'diffuser', 'lamp', 'soft'] },
  { id: 'glow', label: 'Self-care & style', categories: ['Beauty', 'Fashion'], keywords: ['serum', 'hydrating', 'balm', 'tote', 'sunglasses', 'silk', 'beanie'] },
]

const BUDGETS = [
  { id: 'under2000', label: 'Under ₹2,000', max: 2000 },
  { id: 'under3500', label: 'Under ₹3,500', max: 3500 },
  { id: 'any', label: 'Flexible / Premium', max: 10000 },
]

function scoreProduct(product, recipient, vibe, budget) {
  let score = 55
  const reasons = []

  const vibeObj = VIBES.find(v => v.id === vibe)
  const budgetObj = BUDGETS.find(b => b.id === budget)

  if (budgetObj && product.price <= budgetObj.max) {
    score += 18
    reasons.push(`Fits ${budgetObj.label.toLowerCase()}`)
  } else if (budgetObj) {
    score -= 22
  }

  if (vibeObj?.categories.includes(product.category)) {
    score += 16
    reasons.push(`Matches ${vibeObj.label.toLowerCase()}`)
  }

  const haystack = `${product.name} ${product.description} ${product.materials}`.toLowerCase()
  const keywordHit = vibeObj?.keywords.find(k => haystack.includes(k))
  if (keywordHit) {
    score += 8
  }

  if (recipient === 'workspace' && (product.category === 'Home & Living' || product.category === 'Electronics')) {
    score += 8
    reasons.push('Ideal for desk & home')
  } else if (recipient === 'friend' && product.rating >= 4.7) {
    score += 6
    reasons.push('Crowd-favorite gift')
  } else if (recipient === 'partner' && (product.badge === 'Limited' || product.badge === 'Clean beauty' || product.price >= 2000)) {
    score += 6
    reasons.push('Elevated gifting pick')
  }

  if (product.rating >= 4.8) {
    score += 4
    reasons.push(`Top-rated ${product.rating}★`)
  }

  return {
    product,
    match: Math.max(58, Math.min(99, score)),
    reasons: reasons.slice(0, 3),
  }
}

export default function Concierge() {
  const { addToCart, toggleCompare, compareIds } = useStore()
  const [step, setStep] = useState(1)
  const [recipient, setRecipient] = useState('myself')
  const [vibe, setVibe] = useState('minimal')
  const [budget, setBudget] = useState('under3500')

  const recommendations = useMemo(() => {
    return products
      .map(p => scoreProduct(p, recipient, vibe, budget))
      .sort((a, b) => b.match - a.match || b.product.rating - a.product.rating)
      .slice(0, 4)
  }, [recipient, vibe, budget])

  const restart = () => {
    setStep(1)
  }

  return (
    <div className="concierge-page">
      <header className="concierge-hero">
        <span className="eyebrow"><Sparkles size={13} /> Smart Gift & Budget Concierge</span>
        <h1>Find your perfect pick<br /><em>in 3 quick taps.</em></h1>
        <p>
          Skip endless scrolling. Tell us who you’re shopping for, your vibe, and your budget — our
          match engine scores every piece in the catalog and explains why it fits.
        </p>
      </header>

      {step <= 3 ? (
        <section className="concierge-card">
          <div className="concierge-progress">
            {[1, 2, 3].map(n => (
              <div key={n} className={step >= n ? 'cp-dot active' : 'cp-dot'}>
                <b>{n}</b>
                <span>{n === 1 ? 'Who' : n === 2 ? 'Vibe' : 'Budget'}</span>
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="concierge-step">
              <h2>Who are you shopping for?</h2>
              <div className="concierge-options">
                {RECIPIENTS.map(opt => (
                  <button
                    type="button"
                    key={opt.id}
                    className={recipient === opt.id ? 'concierge-opt active' : 'concierge-opt'}
                    onClick={() => {
                      setRecipient(opt.id)
                      setStep(2)
                    }}
                  >
                    <strong>{opt.label}</strong>
                    <small>{opt.sub}</small>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="concierge-step">
              <h2>Which aesthetic feels right?</h2>
              <div className="concierge-options">
                {VIBES.map(opt => (
                  <button
                    type="button"
                    key={opt.id}
                    className={vibe === opt.id ? 'concierge-opt active' : 'concierge-opt'}
                    onClick={() => {
                      setVibe(opt.id)
                      setStep(3)
                    }}
                  >
                    <strong>{opt.label}</strong>
                    <small>{opt.categories.join(' · ')}</small>
                  </button>
                ))}
              </div>
              <button type="button" className="clear-filters-link concierge-back" onClick={() => setStep(1)}>
                ← Back
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="concierge-step">
              <h2>What budget should we aim for?</h2>
              <div className="concierge-options three">
                {BUDGETS.map(opt => (
                  <button
                    type="button"
                    key={opt.id}
                    className={budget === opt.id ? 'concierge-opt active' : 'concierge-opt'}
                    onClick={() => {
                      setBudget(opt.id)
                      setStep(4)
                    }}
                  >
                    <strong>{opt.label}</strong>
                    <small>Scored & ranked instantly</small>
                  </button>
                ))}
              </div>
              <button type="button" className="clear-filters-link concierge-back" onClick={() => setStep(2)}>
                ← Back
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="concierge-results">
          <div className="concierge-results-head">
            <div>
              <span className="eyebrow">Your personalized shortlist</span>
              <h2>Top matches for you</h2>
            </div>
            <button type="button" className="button outline" onClick={restart}>
              <RotateCcw size={14} /> Retake quiz
            </button>
          </div>

          <div className="match-grid">
            {recommendations.map(({ product, match, reasons }) => {
              const comparing = compareIds.includes(product.id)
              return (
                <article className="match-card" key={product.id}>
                  <Link to={`/product/${product.id}`} className="match-img">
                    <img src={product.image} alt={product.name} />
                    <span className="match-score-pill">{match}% Match</span>
                  </Link>
                  <div className="match-body">
                    <span className="product-category">{product.category}</span>
                    <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
                    <div className="match-price-row">
                      <strong>₹{product.price.toLocaleString('en-IN')}</strong>
                      <span><Star size={12} fill="currentColor" /> {product.rating}</span>
                    </div>
                    <ul className="match-reasons">
                      {reasons.map(r => (
                        <li key={r}><Check size={12} /> {r}</li>
                      ))}
                    </ul>
                    <div className="match-actions">
                      <button
                        type="button"
                        className="button primary"
                        onClick={() => addToCart(product, 1, product.variants[0], { openDrawer: true })}
                      >
                        <ShoppingBag size={14} /> Add to bag
                      </button>
                      <button
                        type="button"
                        className={comparing ? 'button outline match-compare active' : 'button outline match-compare'}
                        onClick={() => toggleCompare(product)}
                        aria-label={`Compare ${product.name}`}
                      >
                        <Scale size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="concierge-cta-banner">
            <div>
              <h3>Want to pair these together and save 15%?</h3>
              <p>Head over to our interactive Bundle Studio to style them side-by-side.</p>
            </div>
            <Link to="/studio" className="button primary">
              Open Bundle Studio <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}
