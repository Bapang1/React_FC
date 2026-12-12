import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = () => {
  return (
    <div className='h-full w-2/3 overflow-hidden relative rounded-xl p-6 flex items-center justify-between'>
      <img className='h-full w-full object-cover rounded-2xl' src="https://images.unsplash.com/photo-1724627559656-9652a42c7e91?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
      <RightCardContent />
      
    </div>
  )
}

export default RightCard
