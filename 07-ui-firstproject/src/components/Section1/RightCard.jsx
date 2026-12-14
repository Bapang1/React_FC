import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full w-80 overflow-hidden relative rounded-4xl p-1 flex shrink-0 items-center justify-between'>
      <img className='h-full w-full object-cover rounded-2xl' src={props.img} alt="" />
      <RightCardContent idx={props.idx} tag={props.tag} />
      
    </div>
  )
}

export default RightCard
