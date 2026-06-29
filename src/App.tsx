
import { LoginForm } from './components/LoginForm'
import { Counter } from './components/Counter'
import { Greeting } from './components/Greeting'
import { Todo } from './components/Todo'

function App() {
  return (
    <main>
      <Greeting name="Student" />
      <Counter />
      <LoginForm />
      <Todo />
    </main>
  )
}

export default App
