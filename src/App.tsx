import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import Account from './pages/Account'
import Wishlist from './pages/Wishlist'
export default function App() {
  return <Routes><Route element={<MainLayout />}>
    <Route index element={<Home />} /><Route path="shop/:category?" element={<Shop />} /><Route path="product/:id" element={<ProductDetail />} />
    <Route path="cart" element={<Cart />} /><Route path="checkout" element={<Checkout />} /><Route path="login" element={<Login />} /><Route path="register" element={<Register />} />
    <Route path="account" element={<Account />} /><Route path="wishlist" element={<Wishlist />} /><Route path="*" element={<Home />} /></Route></Routes>
}
