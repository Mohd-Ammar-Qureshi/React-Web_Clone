import React from 'react'
import RightContent from './RightContent'
import LeftContent from './LeftContent'

const Page2Content = () => {
  return (
    <div className='pb-16 pt-8 flex items-center justify-between px-14 h-[90vh]'>
       <LeftContent/>
       <RightContent/>     
    </div>
  )
}

export default Page2Content
