import { useState } from 'react'
import { User, Package, Heart, MapPin, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'

export default function Account() {
  const { orders, wishlist, profile, updateProfile, addresses, addAddress, removeAddress, showToast } = useStore()
  const [section, setSection] = useState('overview')
  const [profileForm, setProfileForm] = useState(profile)
  const [addrForm, setAddrForm] = useState({ label: 'Home', street: '', city: '', pin: '' })

  const saveProfile = (e) => {
    e.preventDefault()
    updateProfile({
      name: profileForm.name.trim(),
      email: profileForm.email.trim(),
      phone: profileForm.phone.trim(),
    })
  }

  const saveAddress = (e) => {
    e.preventDefault()
    if (!addrForm.street.trim() || !addrForm.city.trim() || !/^\d{6}$/.test(addrForm.pin.trim())) {
      showToast('Enter street, city, and a valid 6-digit PIN code.', 'error')
      return
    }
    addAddress({
      label: addrForm.label.trim() || 'Home',
      street: addrForm.street.trim(),
      city: addrForm.city.trim(),
      pin: addrForm.pin.trim(),
    })
    setAddrForm({ label: 'Home', street: '', city: '', pin: '' })
  }

  return (
    <div className="account-page">
      <aside className="account-nav">
        <h2>My Shopora</h2>
        <Link to="/account" className="active">Account</Link>
        <Link to="/orders">My orders</Link>
        <Link to="/wishlist">Wishlist</Link>
      </aside>

      <main className="account-content">
        <span className="eyebrow">My account</span>
        <h1>{profile.name ? `Welcome back, ${profile.name.split(' ')[0]}` : 'Welcome back'}</h1>

        <div className="account-cards">
          <Link to="/orders">
            <Package />
            <span><strong>My orders</strong><small>{orders.length} {orders.length === 1 ? 'order' : 'orders'}</small></span>
          </Link>
          <Link to="/wishlist">
            <Heart />
            <span><strong>Wishlist</strong><small>{wishlist.length} saved pieces</small></span>
          </Link>
          <button
            type="button"
            className={section === 'addresses' ? 'account-card-btn active' : 'account-card-btn'}
            onClick={() => setSection(section === 'addresses' ? 'overview' : 'addresses')}
          >
            <MapPin />
            <span><strong>Addresses</strong><small>{addresses.length} saved · Manage details</small></span>
          </button>
          <button
            type="button"
            className={section === 'profile' ? 'account-card-btn active' : 'account-card-btn'}
            onClick={() => setSection(section === 'profile' ? 'overview' : 'profile')}
          >
            <User />
            <span><strong>Profile</strong><small>{profile.email || 'Add personal details'}</small></span>
          </button>
        </div>

        {section === 'profile' && (
          <section className="account-panel">
            <h2>Personal information</h2>
            <form className="form-grid" onSubmit={saveProfile}>
              <label>
                Full name
                <input
                  value={profileForm.name}
                  onChange={e => setProfileForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="Your name"
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={e => setProfileForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                />
              </label>
              <label className="full">
                Phone number
                <input
                  value={profileForm.phone}
                  onChange={e => setProfileForm(p => ({ ...p, phone: e.target.value }))}
                  placeholder="+91 98765 43210"
                />
              </label>
              <div className="full">
                <button type="submit" className="button primary">Save profile</button>
              </div>
            </form>
          </section>
        )}

        {section === 'addresses' && (
          <section className="account-panel">
            <h2>Saved delivery addresses</h2>
            {addresses.length > 0 && (
              <div className="saved-address-list">
                {addresses.map(addr => (
                  <article key={addr.id} className="address-item">
                    <div>
                      <strong>{addr.label}</strong>
                      <p>{addr.street}, {addr.city} — {addr.pin}</p>
                    </div>
                    <button
                      type="button"
                      className="icon-button"
                      onClick={() => removeAddress(addr.id)}
                      aria-label={`Remove ${addr.label} address`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </article>
                ))}
              </div>
            )}
            <form className="form-grid" onSubmit={saveAddress}>
              <label>
                Label
                <input
                  value={addrForm.label}
                  onChange={e => setAddrForm(a => ({ ...a, label: e.target.value }))}
                  placeholder="Home / Studio"
                />
              </label>
              <label>
                PIN code
                <input
                  value={addrForm.pin}
                  onChange={e => setAddrForm(a => ({ ...a, pin: e.target.value }))}
                  placeholder="110001"
                  maxLength={6}
                />
              </label>
              <label className="full">
                Street address
                <input
                  value={addrForm.street}
                  onChange={e => setAddrForm(a => ({ ...a, street: e.target.value }))}
                  placeholder="House / flat, street, area"
                />
              </label>
              <label className="full">
                City
                <input
                  value={addrForm.city}
                  onChange={e => setAddrForm(a => ({ ...a, city: e.target.value }))}
                  placeholder="City"
                />
              </label>
              <div className="full">
                <button type="submit" className="button primary">Add address</button>
              </div>
            </form>
          </section>
        )}
      </main>
    </div>
  )
}
