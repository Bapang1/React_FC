import React from 'react'
import RightCards from './RightCard'

const RightContent = () => {
  return (
    <div className='h-full w-2/3 flex rounded-4xl overflow-x-auto flex-nowrap gap-10 p-6 '>
      <RightCards />
      <RightCards />
      <RightCards />
     
    </div>
  )
}

export default RightContent
