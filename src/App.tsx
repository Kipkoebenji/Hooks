import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // const handleCount = () =>{
  //   setCount(count + 1)
  // }

  return (
    <>
     <p>your count is {count}</p>
     <button
       type='button'
     onClick={() => setCount(count + 1)} //The functional form is better if you want to use the previous this.state
     //ie onClick={() => setCount(prevCount => prevCount + 1)}
     >
      Increment
     </button>
    </>
  )
}

export default App
