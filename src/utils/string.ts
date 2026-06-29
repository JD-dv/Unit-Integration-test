export function capitalize(value: string) {
  if (value.length === 0) {
    return ''
  }

  return value[0].toUpperCase() + value.slice(1)
}

export function fullName(firstName: string, lastName: string) {
  return `${firstName} ${lastName}`.trim()
}

export function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()
}
