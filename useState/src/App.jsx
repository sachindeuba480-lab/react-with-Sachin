
import { useState } from 'react'

function App() {
  const [counter, setCounter] = useState(5)

  const addValue = () => {
    setCounter((prevCounter) => {
      if (prevCounter < 25) {
        return prevCounter + 1
      }
      return prevCounter
    })
  }

  const removeValue = () => {
    setCounter((prevCounter) => {
      if (prevCounter > 0) {
        return prevCounter - 1
      }
      return prevCounter
    })
  }

  return (
    <>
      <h1>React with Sachin</h1>

      <h2>Counter Value: {counter}</h2>

      <button onClick={addValue}>Add Value</button>

      <button onClick={removeValue}>Remove Value</button>

      <p>Footer: {counter}</p>
    </>
  )
}

export default App
