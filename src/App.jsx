import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Component/Home/Home'
import About from './Component/About/About'
import Products from './Component/Products/Products'
import Contact from './Component/Contact/Contact'
import SingleProduct from './Component/SingleProduct/SingleProduct'
import Cart from './Component/Cart/Cart'
import ErrorPage from './Component/ErrorPage/ErrorPage'
import Header from './Component/Header/Header'
import Footer from './Component/Footer/Footer'
import Login from './Component/Login/Login'

function App() {

  return (
    <>
      <div>
        <BrowserRouter>
          <Header/>
          <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/about' element={<About />}/>
            <Route path='/products' element={<Products />}/>
            <Route path='/contact' element={<Contact />}/>
            <Route path='/singleproduct/:id' element={<SingleProduct />}/>
            <Route path='/cart' element={<Cart />}/>
            <Route path='/login' element={<Login />}/>
            <Route path='/*' element={<ErrorPage />}/>
          </Routes>
          <Footer/>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
