import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)

  return (
    <section>
      <h2>Counter</h2>
      <p>Count: {count}</p>
      <button type="button" onClick={() => setCount((current) => current + 1)}>
        Add one
      </button>
    </section>
  )
}
