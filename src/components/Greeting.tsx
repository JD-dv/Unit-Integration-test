type GreetingProps = {
  name?: string
}

export function Greeting({ name = 'friend' }: GreetingProps) {
  return <h2>Hello, {name}!</h2>
}
