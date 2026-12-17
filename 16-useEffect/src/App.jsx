import React, { useEffect, useState } from 'react'

const App = () => {

  const [num, setnum] = useState(0)
  const [num2, setnum2] = useState(100)

  useEffect( function(){
    console.log('use effect is working');
        
  },[])
  return (
    <div>
      <h1>Value of num is {num}</h1>
      <h1>Value of num2 is {num2}</h1>
      <button onMouseLeave={()=>{
        setnum2(num2+10)
      }} onMouseEnter={()=>{
          setnum(num+1)
      }}>Click me</button>
    </div>
  )
}

export default App
