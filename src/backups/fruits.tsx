import { useState } from 'react'

function getFruitCount(fruits: string[]) {
  return fruits.length
}

export default function App() {
  const [fruits, setFruits] = useState<string[]>([])
  const [fruitName, setFruitName] = useState('')
  const fruitCount = getFruitCount(fruits)

  function addFruit() {
    setFruits([fruitName, ...fruits])
    setFruitName('')
  }

  return (
    <>
      <input
        type="text"
        value={fruitName}
        onChange={event => {
          setFruitName(event.target.value)
        }}
        onKeyDown={event => {
          if (event.key === 'Enter') setFruits([fruitName, ...fruits])
          setFruitName('')
        }}
      />
      <button
        onClick={() => {
          setFruits([fruitName, ...fruits])
          setFruitName('')
        }}>
        {' '}
        추가
      </button>
      <div>{fruits.length}</div>
      <ul>
        {fruits.map(fruit => {
          return <li key={fruit}>{fruit}</li>
        })}
      </ul>
    </>
  )
}
