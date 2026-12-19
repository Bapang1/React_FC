
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='flex items-center justify-between bg-green-800 px-8 py-4 w-full'>
      <h1 className='text-xl  font-bold text-white'>
        Jagannath
      </h1>

      <div className='flex gap-8 text-white'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
      </div>
    </div>
  )
}

export default NavBar
