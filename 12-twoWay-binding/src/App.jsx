import React ,{useState} from 'react'

const App = () => {
  
  const [text, setfirst] = useState('')
  const btnClick = (elm)=>{
    elm.preventDefault();
    console.log("form submitted",text);
    setfirst('')
    
    
  }
  return (
    <div>
      <form onSubmit={(elm)=>{btnClick(elm)}}  action="">
      <input  type="text" placeholder='Enter your name' 
      value={text}
      onChange={(e)=>
        {setfirst(e.target.value);
        
      }}/>
      <button >Submit</button>
      </form>
    </div>
  )
}

export default App
