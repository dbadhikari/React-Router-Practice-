import React from 'react'
import Navbar from './pages/navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import Contact from './pages/contact'
import Aboutus from './pages/aboutus'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/aboutus' element={<Aboutus/>} />
        <Route path='/contact' element={<Contact/>} />
      </Routes>
    </div>
  )
}

export default App