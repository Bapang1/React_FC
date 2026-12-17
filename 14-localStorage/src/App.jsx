import React from 'react'

const App = () => {

  const user = {
    userName:'Riya',
    age:18,
    city:'Bangalore'
  }

  localStorage.setItem('userss',JSON.stringify(user))
  const usera = JSON.parse(localStorage.getItem('userss'));
  console.log(usera);
   
  return (
    <div className='text-white' >
      <h1>Hello</h1>
    </div>
  )
}

export default App
