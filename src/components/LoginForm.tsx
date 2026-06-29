import { useState } from 'react'
import type { FormEvent } from 'react'
import { login } from '../services/auth'
import { validateLogin } from '../utils/validation'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationError = validateLogin(email, password)

    if (validationError) {
      setMessage(validationError)
      return
    }

    try {
      const user = await login(email, password)
      setMessage(`Welcome, ${user.name}!`)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Login failed')
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Login form">
      <h1>Login</h1>

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      <button type="submit">Sign in</button>

      {message ? <p role="status">{message}</p> : null}
    </form>
  )
}
