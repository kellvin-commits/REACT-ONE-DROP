import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import {toast, ToastContainer} from 'react-toastify'
import Home from './pages/Home'
import Service from './pages/Service'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Reviews from './pages/Reviews'
import Navbar from './components/Navbar'
import Booking from './pages/Booking'
import Footer from './components/Footer'
import Product from './pages/Product'
import Video from './pages/Video'

const App = () => {
  const Location=useLocation();
  return (
    <div>
      <ToastContainer/>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/services' element={<Service/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/reviews' element={<Reviews/>}/>
        <Route path='/booking' element={<Booking/>}/>
        <Route path='/products' element={<Product/>}/>
        <Route path='/videos' element={<Video/>}/>
        <Route path='/contact' element={<Contact/>}/> 
        <Route path='*' element={<NotFound/>}/> 
        </Routes>
      <Footer/>
   
    </div>
  )
}

export default App