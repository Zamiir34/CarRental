import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Cars from './components/Cars'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AdminDashboard from './components/AdminDashboard'

const App = () => {
  return (
    <div>
      <Navbar />
      <Home />
      <Cars />
      <About />
      <Contact />
      <AdminDashboard />
      <Footer />
    </div>
  )
}

export default App
