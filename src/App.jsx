import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  
  const incrementState = ()=>{
    return setCount(count + 1)
  }
  const decrementState = ()=>{
   if(count > 0){
    setCount(count - 1)
   }
   else{
    setCount(0)
   }

  // return count>0?setCount(count -1):setCount(0);
  }
  
  return (
    <>
      <div className='w-full h-screen bg-gray-800 text-center'>
        <h2 className='w-full h-9 m-auto p-5 text-6xl text-center font-semibold text-white pt-12'>Task 2 - Counter App</h2>

        <h3 className='text-white font-medium text-center mt-16 text-8xl'>{count}</h3>
        
        <button className='w-auto h-auto bg-white px-5 py-3 rounded text-2xl  mt-5' onClick={incrementState}>Increment</button>

        <button className='w-auto h-auto bg-white px-5 py-3 mx-2 rounded text-2xl  mt-5'onClick={decrementState}>Decrement</button>
      </div>
    </>
  )
}

export default App
