import { useState } from 'react'

export function Todo() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState<string[]>([])

  function addTodo() {
    if (!text.trim()) {
      return
    }

    setTodos((currentTodos) => [...currentTodos, text])
    setText('')
  }

  return (
    <section>
      <h2>Todo</h2>
      <label htmlFor="todo">New todo</label>
      <input
        id="todo"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="button" onClick={addTodo}>
        Add todo
      </button>

      <ul>
        {todos.map((todo) => (
          <li key={todo}>{todo}</li>
        ))}
      </ul>
    </section>
  )
}
