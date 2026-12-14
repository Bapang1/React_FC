import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
        <div className='bg-white text-2xl font-bold rounded-full h-8 w-8 flex justify-center items-center'>{props.idx+1}</div>
    <div className='text-white'>
           
            <p className='text-ml leading-relaxed mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo expedita praesentium fugiat quia exercitationem harum.</p>
        <div className='flex justify-between'>
            <button className='bg-blue-400 font-semibold px-7 py-3 rounded-full'>{props.tag}</button>
            <button className='bg-blue-400 font-semibold px-3 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
        </div>
        </div>        
      </div>
    
  )
}

export default RightCardContent
