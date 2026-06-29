export function isRequired(value: string) {
  return value.trim().length > 0
}

export function isEmail(value: string) {
  return value.includes('@') && value.includes('.')
}

export function validateLogin(email: string, password: string) {
  if (!isRequired(email)) {
    return 'Email is required'
  }

  if (!isEmail(email)) {
    return 'Email must be valid'
  }

  if (!isRequired(password)) {
    return 'Password is required'
  }

  return null
}
