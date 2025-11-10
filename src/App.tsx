import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [car, setCar] = useState({
    brand:"Toyota",
    model:"Corolla",
    year:2020
  })

  const updateColor = () => {
  setCar(() => {
    return { ...car, brand: "blue" }
  });
}

  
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

     <h2>Car Details</h2>
     <p>
      Your car is a {car.brand} {car.model} from {car.year}
     </p>
     <button
     type='button'
     onClick={updateColor}
     >Change car name</button>
    </>
  )
}

export default App
