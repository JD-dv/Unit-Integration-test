export type LoginResult = {
  name: string
}

export async function login(email: string, password: string): Promise<LoginResult> {
  if (email === 'student@example.com' && password === 'password123') {
    return { name: 'Student' }
  }

  throw new Error('Invalid email or password')
}
