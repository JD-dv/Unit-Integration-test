import { describe, test, expect } from 'vitest'
import {add, subtract,divide} from "../../src/utils/math"

// TODO: Import one plain TypeScript function from src/utils.
describe('practice unit tests 01', () => {
  // TODO: Write a unit test with expect().
  test('write your first unit test', () => {
    expect(add(2,2)).toBe(4)
  })

  test("substraction", () =>{
    expect(subtract(2,2)).toBe(0)
  })

  test("divide", ()=>{
    expect(() => divide(10,0)).toThrow('Cannot divide by zero')
  })

})
