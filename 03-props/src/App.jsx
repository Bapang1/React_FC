import React from 'react'
import Card from './component/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user = 'Riya' img="https://images.unsplash.com/photo-1766733041960-0de62f403e7b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
      <Card user = 'Shrinika' img="https://plus.unsplash.com/premium_photo-1719618754072-fc516f6698b1?q=80&w=798&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
    </div>
  )
}

export default App
