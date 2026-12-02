import type { CSSProperties } from 'react'

/**
 * A restaurant is always shown as its color square followed by its name in
 * body text; the name itself is never colored. The square is 9 to 14px with
 * an inset outline so light accents still read on white (radius 2, 3 from
 * 12px, 4 at 14px as on the Restaurants list), and 20px (radius 5) heading a
 * restaurant's panel on the dashboard.
 *
 * Since the depth round (handoff/feedback-dec-1) it has an acrylic look, raised and a
 * little shiny, mixed from its own color (data, not a token) and scaled by --chip-depth:
 * the `restaurant-square` utility in index.css, with half the offsets below 12px (`--sq-scale`).
 */

export function RestaurantSquare({
  color,
  size = 10,
  className = '',
}: {
  color: string
  size?: number
  className?: string
}) {
  const style = {
    width: size,
    height: size,
    '--sq': color,
    '--sq-scale': size >= 12 ? 1 : 0.5,
    borderRadius: size >= 20 ? 5 : size >= 14 ? 4 : size >= 12 ? 3 : 2,
  } as CSSProperties
  return <span aria-hidden="true" className={`restaurant-square inline-block flex-none ${className}`} style={style} />
}

type Props = {
  name: string
  color: string
  size?: number
  /** 'label' is the 14px semibold header form; 'meta' the 12px bold form on cards; 'row' the 15px semibold name heading a list row (WT-Ops-Overview). */
  variant?: 'label' | 'meta' | 'row' | 'plain'
  className?: string
}

export function RestaurantName({ name, color, size, variant = 'label', className = '' }: Props) {
  const text =
    variant === 'label'
      ? 'gap-1.5 text-14 font-semibold text-text'
      : variant === 'row'
        ? 'gap-2 text-15 font-semibold text-text'
        : variant === 'meta'
          ? 'gap-1.5 text-12 font-bold text-text-body'
          : 'gap-1.5 text-text-body'
  const sq = size ?? (variant === 'meta' ? 9 : 10)
  return (
    <span className={`inline-flex min-w-0 items-center ${text} ${className}`}>
      <RestaurantSquare color={color} size={sq} />
      <span className="truncate">{name}</span>
    </span>
  )
}

/** "All restaurants": a 2×2 grid of the four accents, 11px square. */
export function AllRestaurantsSquare({ colors, className = '' }: { colors: string[]; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid flex-none gap-px ${className}`}
      style={{ gridTemplateColumns: 'repeat(2, 5px)', width: 11, height: 11 }}
    >
      {colors.slice(0, 4).map((c, i) => (
        <span
          key={i}
          className="restaurant-square"
          style={{ '--sq': c, '--sq-scale': 0.5, borderRadius: 1.5 } as CSSProperties}
        />
      ))}
    </span>
  )
}
