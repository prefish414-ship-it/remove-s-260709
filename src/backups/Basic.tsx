import { useState } from 'react'

export default function App() {
  //let count = 1
  const [count, setCount] = useState(1)

  return (
    <>
      <h1
        onClick={() => {
          setCount(count + 1)
          console.log(count)
        }}>
        Count: {count}
      </h1>
    </>
  )
}
