import React ,{useState} from 'react'

const App = () => {
  const [first, setfirst] = useState('helo')
  const btnClick = (elm)=>{
    elm.preventDefault();
    console.log(first);
    
  }
  return (
    <div>
      <form onSubmit={(elm)=>{btnClick(elm)}}  action="">
      <input  type="text" placeholder='Enter your name' />
      <input type="text" placeholder='enter age' />
      <button >Submit</button>
      </form>
    </div>
  )
}

export default App
