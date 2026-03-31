import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-7 flex flex-col justify-between'>
            <h2 className=' font-semibold bg-white rounded-full h-10 w-10 flex flex-col justify-center items-center'>{props.id}</h2>
            <div>
                <p className=' mb-7 pb-7 pl-2 rounded-t-md rounded-b-xl leading-6 font-bold text-sm from-neutral-300 bg-gradient-to-r  from-blue-200 to-indigo-300 mask-b-from-indigo-100'>{props.description}</p>
                <div className='flex justify-between'>
                    <button className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg">
                        {
                        props.status}
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-full  bg-white/20 backdrop-blur-md text-white transition-all duration-300 hover:bg-white hover:text-black"><i class="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent
