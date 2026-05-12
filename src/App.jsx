import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Collections from './pages/Collections'
import Navbar from './components/Navbar'
import CountryDetail from './pages/CountryDetail'
import Collections from './pages/Collections'
// import Footer from './components/Footer'git 
import './App.css'

function App() {

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/collections' element={<Collections />} />
        <Route path='/country/:countryName' element={<CountryDetail />} />
      </Routes>

      {/* <Footer /> */}
    </BrowserRouter>
  )
}

export default App
