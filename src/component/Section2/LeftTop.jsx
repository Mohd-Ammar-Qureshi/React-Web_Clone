import React from 'react'
import { Zap } from "lucide-react";


const LeftTop = () => {
  return (
    <div className='px-10 '>
        <h1 className="text-3xl font-bold leading-tight">
         E-com market is expected to expected to exceed 
        <span className="bg-lime-400 rounded-full px-1">$300B</span> in 2027</h1>

        <div className='flex items-center mb-7'>
          <span className='text-3xl text-blue-500 pr-7 mt-1'><Zap size={28} strokeWidth={1.5} /></span>
          <p className="text-gray-600 font-semibold text-sm pr-20  mt-5 max-w-md leading-relaxed">
             In India MSME contribution to eTailing sales is expected to grow
          between 60–70% annually to reach USD50Bn by FY 2027
         </p>
        </div>
  </div>
  )
}

export default LeftTop
