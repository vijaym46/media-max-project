import { useState } from 'react'
import './App.css'
import Header from './component/Header'
import Hero from './component/Hero'
import BrandDetail from './component/BrandDetail'
import Work from './component/Work'
import DesignFounder from './component/DesignFounder'
import Testimonials from './component/Testimonials'
import ViewProject from './component/ViewProject'
import Blog from './component/Blog'
import Subscribe from './component/Subscribe'
import Footer from './component/Footer'

function App() {

  return (
    <div className='relative'>
      <Header />
      <Hero />
      <BrandDetail />
      <Work />
      <DesignFounder />
      <Testimonials />
      <ViewProject />
      <Blog />
      <Subscribe />
      <Footer />
    </div>
  )
}

export default App
