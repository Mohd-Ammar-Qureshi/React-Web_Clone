import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-2/3 p-5 flex flex-nowrap overflow-x-auto gap-4'>
      {props.users.map(function(elem){

        return(
          <RightCard img={elem.image} id={elem.id} status={elem.status} description={elem.description}/>
        )
      })}

    </div>
  )
}

export default RightContent