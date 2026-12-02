import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AllRestaurantsSquare, RestaurantSquare } from './RestaurantName'

/**
 * A restaurant's color is group data and lands in a CSS custom property (--sq). The database
 * accepts only #RRGGBB, so this is the second line: React sets one property through
 * style.setProperty, so a value that tries to close the declaration and add another adds
 * nothing (OT-188).
 */
describe("a restaurant's color in CSS", () => {
  const hostile = 'red; background: url(https://example.com/x.png); width: 999px'

  it('sets --sq from a real color', () => {
    const { container } = render(<RestaurantSquare color="#a3336d" size={20} />)
    const square = container.firstElementChild as HTMLElement
    expect(square.style.getPropertyValue('--sq')).toBe('#a3336d')
  })

  it('cannot add a declaration through the color', () => {
    const { container } = render(<RestaurantSquare color={hostile} size={20} />)
    const square = container.firstElementChild as HTMLElement
    expect(square.style.getPropertyValue('background')).toBe('')
    expect(square.style.getPropertyValue('background-image')).toBe('')
    expect(square.style.width).toBe('20px')
    // The whole string stays one property's value (a browser drops it as invalid; jsdom keeps it).
    expect(square.style.getPropertyValue('--sq')).toBe(hostile)
  })

  it('cannot add one through the All Restaurants grid either', () => {
    const { container } = render(<AllRestaurantsSquare colors={[hostile, '#123456']} />)
    for (const cell of container.querySelectorAll<HTMLElement>('.restaurant-square-sm')) {
      expect(cell.style.getPropertyValue('background')).toBe('')
      expect(cell.style.width).toBe('')
    }
  })
})
