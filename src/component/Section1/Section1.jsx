import React from 'react'
import Navbar from './Navbar'
import Page1Content from './Page1Content'
import { Users } from 'lucide-react'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full pt-5 mb-5 bg-white rounded-3xl shadow-xl overflow-hidden'>
      <Navbar/>
      <Page1Content users={props.users}/>
    </div>
  )
}

export default Section1
