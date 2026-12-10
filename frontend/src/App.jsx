import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import Home from './pages/Home.jsx'
import Seller from './pages/Seller.jsx'
import Product from './pages/Product.jsx'
import About from './pages/About.jsx'
import Videos from './pages/Videos.jsx'
import Register from './pages/Register.jsx'
import Admin from './pages/Admin.jsx'
import { NotFound } from './ui.jsx'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="app">
      <ScrollTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/etalase" element={<Home />} />
        <Route path="/penjual/:id" element={<Seller />} />
        <Route path="/produk/:id" element={<Product />} />
        <Route path="/tentang" element={<About />} />
        <Route path="/video" element={<Videos />} />
        <Route path="/daftar" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}
