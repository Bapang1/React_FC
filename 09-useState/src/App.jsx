import React from 'react'
import { useState } from 'react'


const App = () => {
  const [num, setNum] = useState(0)
  function changeName(){
    setNum (30)
  }
  const [first, setfirst] = useState(0)
  function addO(){
    setfirst(first+1)
  }
  function deco(){
    setfirst(first-1)
  }
  return (
    <>
    <div>
      <h1>Hello number {num}</h1>
      <button onClick={changeName}>Click</button>
    </div>
    <div className='h-50 w-50 bg-red-900 flex gap-15'>
      <h1>{first}</h1>
      <button onClick={addO} className='h-10 w-10 bg-blue-600 pr-10 border-block'>increase</button>
      <button onClick={deco} className='h-8 w-8 bg-blue-600 pl-10'>decrease</button>
    </div>
    </>
  )
}

export default App
