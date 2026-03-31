import React from 'react'

const Box1 = () => {
  return (

      <div className="relative w-60 h-50 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-4xl p-8 text-white shadow-xl overflow-hidden">
        
        {/* Cut Circle */}
        <div className="text-7xl absolute -top-2 -right-2 w-20 h-20 text-black bg-white rounded-full"><i className='ri-arrow-right-up-line '></i></div>

        <h2 className="text-4xl font-bold mb-4">26,7%</h2>
        <p className="text-sm leading-relaxed">
          Expected annual growth of eCom market size
        </p>
      </div>

  )
}

export default Box1
 