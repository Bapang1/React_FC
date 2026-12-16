import React from 'react'


const App = () => {
  function btnclick(){
    console.log("clicked button");
    
  }
  function onMouse(){
    console.log("Enter mouse");
    
  }
  function inputChanging(val){
    console.log(val);
    
  }

  const pageScrolling = (elm)=>{
    if(console.log("seedha scrolling");
    )else{
      console.log('ulta scrolling');
      
    }
  }

  return (
    <>
    {/* <div>
      <h1 className='text-9xl'>Hello</h1>
      <button onMouseEnter={onMouse} onClick={btnclick }>Clicked here</button>
    </div>
    <div>
      <input onChange={function(elm){
        return inputChanging(elm.target.value);
      }} type="text" placeholder='enter name' />
    </div>
    <div className='h-30 w-30 bg-red-900' onMouseMove={(elm)=>{
      console.log(elm.clientX);
      
    }}>

    </div>  */}
    <div onWheel={(elm)=>{
      pageScrolling(elm.deltaY);
    }}>
      <div className='page1'></div>
    <div className='page2'></div>
    <div className='page3'></div>
    </div>

    </>
  )
}

export default App
