import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import Product from './pages/Product'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Wishlist from './pages/Wishlist'
import ProductDetails from './pages/ProductDetails'
import Footer from './components/Footer'
import Carousel from './components/Carousel'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'

function App() {
  const { mode } = useSelector((state) => state.theme);

  useEffect(() => {
    document.documentElement.className = mode;
  }, [mode]);

  return (
    <div className={mode === 'dark' ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Carousel/>} />
        <Route path='/home' element={<Home />} />  
        <Route path='/products' element={<Product/>} />  
        <Route path='/product/:id' element={<ProductDetails />} />
        <Route path='/about' element={<About />} />  
        <Route path='/contact' element={<Contact />} />
        <Route path='/cart' element={<Cart/>} />  
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/wishlist' element={<Wishlist />} />
      </Routes> 
      <Footer />
    </div>
  )
}

export default App
