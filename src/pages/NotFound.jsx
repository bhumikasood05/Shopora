import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="empty-state large">
      <div className="empty-icon">404</div>
      <span className="eyebrow">Page not found</span>
      <h1>We couldn’t find that page.</h1>
      <p>The link may be outdated, or the piece you’re looking for has moved.</p>
      <div className="confirmation-actions">
        <Link to="/" className="button primary">Back to home <ArrowRight /></Link>
        <Link to="/shop" className="button outline">Browse shop</Link>
      </div>
    </div>
  )
}
