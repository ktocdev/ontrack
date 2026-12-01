import { describe, expect, it } from 'vitest'
import { greeting, listNames } from './words'

describe('listNames', () => {
  it('joins names with a comma and a last and', () => {
    expect(listNames([])).toBe('')
    expect(listNames(['IT'])).toBe('IT')
    expect(listNames(['Plumbing', 'Bar'])).toBe('Plumbing and Bar')
    expect(listNames(['Plumbing', 'Bar', 'IT'])).toBe('Plumbing, Bar and IT')
    expect(listNames(['A', 'B', 'C', 'D'])).toBe('A, B, C and D')
  })
})

describe('greeting', () => {
  it('greets by first name for the time of day', () => {
    expect(greeting('Bert Velilla', new Date(2026, 11, 1, 8))).toBe('Good morning, Bert')
    expect(greeting('Bert Velilla', new Date(2026, 11, 1, 12))).toBe('Good afternoon, Bert')
    expect(greeting('Bert Velilla', new Date(2026, 11, 1, 17))).toBe('Good evening, Bert')
    expect(greeting(null, new Date(2026, 11, 1, 9))).toBe('Good morning')
  })
})
