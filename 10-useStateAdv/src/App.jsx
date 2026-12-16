import React, { useState } from 'react'

const App = () => {
//  const [first, setfirst] = useState({user:'Riya', age:30})
//   const btnClick = ()=>{
//     const newFirst = {...first};
//     newFirst.user = 'Shrinika';
//     newFirst.age = '07';
//     setfirst(newFirst)
//   }

// const [num, setNum] = useState([10,20,30])
//   const btnClick = ()=>{
//     // const newNum = [...num];
//     // newNum.push(40);
//     // setNum(newNum)
//     setNum(n=>n.map((i,v)=> v === 1 ? 25 : i))  
//   }

  const [first, setfirst] = useState(10)
  const btnClick = ()=>{
    setfirst(prev => prev + 1)
    setfirst(prev => prev + 1)
    setfirst(prev => prev + 1)
  }

  return (
    // <div>
    //   <h1>{first.user}, {first.age}</h1>
    //   <button onClick={btnClick} className='bg-red-500 b-10 solid p-5'>Click</button>
    // </div>
    // <div>
    //   <h1>{num.join(', ')}</h1>
    //    <button onClick={btnClick} className='bg-red-500 b-10 solid p-5'>Click</button>
    // </div>
    <div>
      <h1>{first}</h1>
      <button onClick={btnClick} className='bg-red-500 b-10 solid p-5'>Click</button>
    </div>
  )
}

export default App
 