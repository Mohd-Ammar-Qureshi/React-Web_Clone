import React from 'react'

const RightContent = () => {
  return (
    <div className="w-1/2 flex justify-center items-center">
      
      {/* Main Image Container */}
      <div className="relative w-[460px] h-[460px]">

        {/* Big Image */}
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          alt="mountain"
          className="w-full h-full object-cover rounded-3xl"
        />

        {/* Top Right Green Card */}
        <div className="absolute top-0 -right-0 p-6 rounded-bl-2xl bg-white h-41 w-41">
          <div className="absolute bottom-3 left-3 flex flex-col justify-self-center items-center bg-lime-400 text-white p-3 rounded-2xl shadow-lg h-38 w-38" >
            <div className="text-3xl my-3">🛒</div>
            <p className="text-sm font-medium">
             Trends of moving
            </p>
            <p className="text-sm font-medium">
            from retail to e-Tail
            </p>
          </div>
          
        </div>

        {/* Bottom Left Blue Card */}
        <div className="absolute bottom-0 -left-0 bg-white p-6 rounded-tr-2xl h-41 w-41">
          <div className="absolute bottom-0 left-0 flex flex-col justify-self-center items-center bg-indigo-500 text-white p-3 rounded-2xl shadow-lg h-38 w-38" >
            <div className="text-3xl my-3">📈</div>
            <p className="text-sm font-medium">
             Fast-growing 
             </p>
             <p className="text-sm font-medium">
              market segment
             </p>
          </div>
          
        </div>

      </div>
    </div>
  )
}

export default RightContent
