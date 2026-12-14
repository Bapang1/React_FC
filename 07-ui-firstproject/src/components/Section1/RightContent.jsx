import React from 'react'
import RightCards from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-2/3 flex rounded-4xl overflow-x-auto flex-nowrap gap-8 p-6 '>
      {props.users.map((elm,idx)=>{
        return (<RightCards key={idx} idx={idx} img={elm.img} tag={elm.tag} />)
      })}
    </div>
  )
}

export default RightContent
