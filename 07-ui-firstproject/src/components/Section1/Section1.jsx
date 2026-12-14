import React from 'react'
import Navber from './Navber'
import Page1Content from './Page1Content'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full'>
        <Navber />
        <Page1Content users={props.users} />
    </div>
  )
}

export default Section1
