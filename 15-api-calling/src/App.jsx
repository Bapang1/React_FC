import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {

  // async function getData(){
  //   const ref = await fetch('https://jsonplaceholder.typicode.com/users')
  //   console.log(ref);
  // }

  // const getData = async ()=>{
  //   const ref = await fetch('https://jsonplaceholder.typicode.com/users')
  //   const data = await ref.json()
  //   console.log(data);
//}


   //using axios for fach data

  // const getData = async ()=>{
  //   const ref = await axios.get('https://jsonplaceholder.typicode.com/users')
  //     console.log(ref.data);
      
  // }
 const [data, setdata] = useState([])
  const getData = async ()=>{
    const ref = await axios.get('https://picsum.photos/v2/list')
    setdata(ref.data);
    
  }
  return (
    <>
    <div>
      <button onClick={getData}>Click On</button>
    </div>

    <div>
      {data.map(function(e,idx){
       return  <h3>{e.author} {idx}</h3>
      })}
    </div>
    </>
  )
}

export default App
