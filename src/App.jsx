import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Account from './pages/Account'

export default function App() {
  return (
    <Routes>
      <Route path="/checkout" element={<Checkout />} />
      <Route path="*" element={<Layout><Routes><Route path="/" element={<Home />} /><Route path="/shop" element={<Shop />} /><Route path="/product/:id" element={<Product />} /><Route path="/cart" element={<Cart />} /><Route path="/wishlist" element={<Wishlist />} /><Route path="/orders" element={<Orders />} /><Route path="/account" element={<Account />} /></Routes></Layout>} />
    </Routes>
  )
}
