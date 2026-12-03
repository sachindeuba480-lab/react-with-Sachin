import { useState } from 'react'





function App() {
// let counter = 15;
let[counter, setCounter]  = useState(15)


const addValue =() => {
  setCounter(prevCounter => prevCounter + 1)
    
  
}
const removeValue =() => {
  console.log("removed", counter)
  setCounter(counter - 1)
}

  return (
    <> 
    <h1>react with sachin</h1>
    <br></br>
    <h2>Counter Value: {counter}</h2>
    

    <button onClick ={addValue}>add value {counter}</button>
    <button onClick={removeValue}>remove value {counter}</button>
    <p>footer: {counter}</p>

    </>
  )
}

export default App
