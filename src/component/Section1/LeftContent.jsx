import React from 'react'
import LeftTop from './LeftTop'
import LeftBottom from './LeftBottom'

const LeftContent = () => {
  return (
    <div className=' h-full w-1/3 flex flex-col justify-between'>
      <LeftTop/>
      <LeftBottom/>
    </div>
  )
}

export default LeftContent
