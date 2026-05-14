import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Navbar from './components/Navbar'
import CountryDetail from './pages/CountryDetail'
import Collections from './pages/Collections'
import Regions from './pages/Regions'
// import Footer from './components/Footer'git 
import './App.css'

function App() {

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collections' element={<Collections />} />
        <Route path='/about' element={<About />} />
        <Route path='/country/:countryName' element={<CountryDetail />} />
        <Route path='/collections/:regionName' element={<Regions />} />
      </Routes>

      {/* <Footer /> */}
    </BrowserRouter>
  )
}

export default App
