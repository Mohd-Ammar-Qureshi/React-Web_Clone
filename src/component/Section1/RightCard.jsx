import React from 'react'
import RightCardContent from './RightCardContent'

function RightCard(props) {
  return (
   <div className='group relative shrink-0 w-60 rounded-3xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2'>
        <img className='h-full w-full object-cover' src={props.img} alt="image" />
        <RightCardContent id={props.id} status={props.status} description={props.description}/>
   </div>
  )
}

export default RightCard
