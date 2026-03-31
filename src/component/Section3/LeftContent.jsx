import React from 'react'
import LeftTop from './LeftTop'
import LeftBottom from './LeftBottom'

const LeftContent = () => {
  return (
    <div className='w-[50%] h-full pt-8 flex flex-col justify-between'>
      <LeftTop/>
      <LeftBottom/>
    </div>
  )
}

export default LeftContent
