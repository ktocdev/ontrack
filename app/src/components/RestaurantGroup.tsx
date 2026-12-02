import { useId, type CSSProperties, type ReactNode } from 'react'
import { RestaurantSquare } from './RestaurantName'
import { IconChevronDown } from './icons'

/**
 * A restaurant's open work on the Ops dashboard and leadership's list (OT-168, OT-172; the
 * depth round, handoff/feedback-dec-1/dashboard-depth.md). The panel is a neutral well
 * (`surface-well`, `shadow-well`); the restaurant's color is its square only.
 *
 * The heading is one button in three parts: the name row (the square, the name and the
 * chevron), a divider and the count row ("6 tickets" and an URGENT badge). Closed, the rows swap
 * depth, the name row lifted and the count row pressed in, through the `heading-closed-*`
 * tokens, set per theme. Open, the divider and the counts hide, the name row is pressed in
 * and the tickets follow it on its background. Closed, it still shows its `pinned` items
 * (urgent tickets, and the ticket open beside the list) under the count row.
 * Without `onToggle` it is a plain heading over every item, for one restaurant picked.
 */
export type GroupItem = { key: string; node: ReactNode; pinned?: boolean }

const INNER = 'calc(var(--radius-group) - 1px)'

export function RestaurantGroup({
  name,
  color,
  open = true,
  onToggle,
  openCount,
  urgentCount,
  items,
}: {
  name: string
  color: string
  open?: boolean
  /** Makes the row a button that opens and closes it. */
  onToggle?: () => void
  openCount: number
  urgentCount: number
  items: GroupItem[]
}) {
  const listId = useId()
  const closed = !!onToggle && !open
  // Every ticket that isn't closed, whatever its status (OT-187), so not "open".
  const tickets = `${openCount} ${openCount === 1 ? 'ticket' : 'tickets'}`
  const shown = closed ? items.filter((i) => i.pinned) : items

  const nameRow = (
    <span
      className={`flex min-h-tap w-full items-center gap-2.5 px-4 py-3 ${
        closed
          ? 'bg-[color:var(--heading-closed-name-bg)] bg-[image:var(--heading-count-bg)] shadow-heading-closed-name'
          : 'bg-[color:var(--heading-name-bg)] shadow-heading-name'
      }`}
      style={{ borderRadius: `${INNER} ${INNER} 0 0` }}
    >
      <RestaurantSquare color={color} size={20} />
      <span className="min-w-0 flex-1 pt-0.5 text-18 leading-[1.2] font-bold tracking-[-0.01em] text-text-secondary">
        {name}
      </span>
      {onToggle && (
        <IconChevronDown
          size={26}
          aria-hidden="true"
          className={`flex-none text-text-secondary transition-transform ${open ? 'rotate-180' : ''}`}
        />
      )}
    </span>
  )

  const countRow = (
    <>
      <span aria-hidden="true" className="block h-px w-full bg-border" />
      <span
        className="flex min-h-[60px] w-full items-center gap-3 bg-[color:var(--heading-closed-count-bg)] p-4 shadow-heading-closed-count"
        style={shown.length === 0 ? { borderRadius: `0 0 ${INNER} ${INNER}` } : undefined}
      >
        <span className="text-20 leading-[1.25] font-semibold whitespace-nowrap text-text">{tickets}</span>
        {urgentCount > 0 && (
          <span className="ml-auto rounded-chip bg-urgent px-2.5 py-[5px] text-14 leading-[1.2] font-bold tracking-[0.04em] whitespace-nowrap text-white uppercase shadow-badge">
            {urgentCount} urgent
          </span>
        )}
      </span>
    </>
  )

  return (
    <section
      aria-label={name}
      style={closed ? { borderColor: 'var(--heading-closed-panel-border)' } : undefined}
      className="flex flex-none flex-col rounded-group border border-border bg-surface-well shadow-well"
    >
      {onToggle ? (
        <h2 className="flex">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={listId}
            aria-label={`${name}, ${tickets}${urgentCount > 0 ? `, ${urgentCount} urgent` : ''}`}
            onClick={onToggle}
            className="flex flex-1 flex-col text-left"
            style={{ borderRadius: INNER }}
          >
            {nameRow}
            {closed && countRow}
          </button>
        </h2>
      ) : (
        <h2 className="flex">{nameRow}</h2>
      )}
      {shown.length > 0 && (
        <div
          id={listId}
          className={`flex flex-col gap-2 px-2.5 pb-2.5 ${closed ? 'pt-2.5' : 'bg-[color:var(--heading-name-bg)]'}`}
          style={{ borderRadius: `0 0 ${INNER} ${INNER}`, '--ticket-radius': 'var(--radius-ticket)' } as CSSProperties}
        >
          {shown.map((i) => (
            <div key={i.key} className="contents">
              {i.node}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
