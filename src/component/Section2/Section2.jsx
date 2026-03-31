import React from 'react'
import Navbar from '../Section1/Navbar'
import Page2Content from './Page2Content'
//..(rafce) for fomate
const Section2 = () => {
  return (
    <div className=' h-screen w-full pt-5 mt-5 bg-white rounded-3xl shadow-xl overflow-hidden'>
      <Navbar/>
      <Page2Content/>
    </div>
  )
}

export default Section2
