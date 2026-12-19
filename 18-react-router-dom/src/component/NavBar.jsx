import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='bg-green-700 flex justify-between px-10'>
      <h1 className='text-2xl text-bold'>Jagannath</h1>
      <div className='flex gap-4'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
      </div>
      
    </div>
  )
}

export default NavBar
