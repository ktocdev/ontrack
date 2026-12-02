import {
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { Link, type LinkProps } from 'react-router'
import { useOpenInPane } from '../app/SplitView'
import { IconChevronDown } from './icons'

/**
 * Cards and rows. A card is white on the screen background with a 1px border
 * and 14px radius; tappable cards lift the border to border-muted on hover.
 * A list card holds rows separated by 1px lines.
 */

// flex-none: inside a scrolling flex column an overflow-hidden card would otherwise shrink and clip its rows.
const SURFACE = 'flex-none border border-border bg-surface text-text'
const CARD = `${SURFACE} rounded-card`

/**
 * A ticket card lifts off what it sits on (the depth round, handoff/feedback-dec-1): shadow-lift
 * and a faint sheen. Its corners are --ticket-radius where a panel sets it (radius-ticket in a
 * restaurant's panel), else radius-card, so it takes no radius-card to override.
 */
const LIFTED = `${SURFACE} rounded-[var(--ticket-radius,var(--radius-card))] bg-[image:var(--sheen-lift)] shadow-lift`

type Lift = {
  /** A ticket card: lifted, with the panel's ticket radius. */
  lifted?: boolean
}

export function Card({ lifted = false, className = '', children, ...rest }: HTMLAttributes<HTMLDivElement> & Lift) {
  return (
    <div className={`${lifted ? LIFTED : CARD} ${className}`} {...rest}>
      {children}
    </div>
  )
}

// The item open in the pane beside its list, on a laptop (OT-159).
const OPEN_CARD = 'border-brand hover:border-brand'
const OPEN_ROW = 'bg-brand-tint-faint'

export function CardLink({ lifted = false, className = '', children, ...rest }: LinkProps & Lift) {
  const open = useOpenInPane(typeof rest.to === 'string' ? rest.to : undefined)
  return (
    <Link
      aria-current={open ? 'page' : undefined}
      className={`${lifted ? LIFTED : CARD} block transition-colors hover:border-border-muted active:bg-surface-hover active:duration-0 ${open ? OPEN_CARD : ''} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  )
}

/** A card whose children are rows; it clips them to the radius. */
export function ListCard({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`${CARD} overflow-hidden ${className}`} {...rest}>
      {children}
    </div>
  )
}

type RowProps = {
  title: ReactNode
  subtitle?: ReactNode
  leading?: ReactNode
  trailing?: ReactNode
  className?: string
}

/** Settings-style row: 60px min height, 10px 14px padding, divider on top (none on the first). */
const ROW =
  'flex min-h-[60px] w-full items-center gap-3 border-t border-border px-3.5 py-2.5 text-left text-text first:border-t-0'
/** Rows that do something: hover tint, and a pressed tint that lands at once. */
const PRESSABLE = 'transition-colors hover:bg-surface-hover active:bg-surface-muted active:duration-0'

function RowBody({ title, subtitle, leading, trailing }: Omit<RowProps, 'className'>) {
  return (
    <>
      {leading}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-14 font-semibold text-text">{title}</span>
        {subtitle && <span className="text-12 text-text-muted">{subtitle}</span>}
      </div>
      {trailing}
    </>
  )
}

export function ListRow({ className = '', ...body }: RowProps) {
  return (
    <div className={`${ROW} ${className}`}>
      <RowBody {...body} />
    </div>
  )
}

/** Row that navigates inside the app. */
export function ListRowLink({ title, subtitle, leading, trailing, className = '', ...rest }: RowProps & LinkProps) {
  const open = useOpenInPane(typeof rest.to === 'string' ? rest.to : undefined)
  return (
    <Link
      aria-current={open ? 'page' : undefined}
      className={`${ROW} ${PRESSABLE} ${open ? OPEN_ROW : ''} ${className}`}
      {...rest}
    >
      <RowBody title={title} subtitle={subtitle} leading={leading} trailing={trailing} />
    </Link>
  )
}

/** Row that opens something on the same screen (a sheet). */
export function ListRowButton({
  title,
  subtitle,
  leading,
  trailing,
  className = '',
  ...rest
}: RowProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'>) {
  return (
    <button type="button" className={`${ROW} ${PRESSABLE} ${className}`} {...rest}>
      <RowBody title={title} subtitle={subtitle} leading={leading} trailing={trailing} />
    </button>
  )
}

/** Row that leaves the app: mailto:, tel:, an external page. */
export function ListRowAnchor({
  title,
  subtitle,
  leading,
  trailing,
  className = '',
  ...rest
}: RowProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'>) {
  return (
    <a className={`${ROW} ${PRESSABLE} ${className}`} {...rest}>
      <RowBody title={title} subtitle={subtitle} leading={leading} trailing={trailing} />
    </a>
  )
}

/** Label above value (Profile's Email and Role): 12px muted label, 14px semibold value. */
export function StackedRow({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className={`${ROW} flex-col items-stretch justify-center gap-[3px]`}>
      <span className="text-12 text-text-muted">{label}</span>
      <div className="text-14 font-semibold">{children}</div>
    </div>
  )
}

/** 36px tinted square that leads a settings row (Help center, Report a problem). */
export function RowIcon({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-control bg-brand-tint-soft text-brand">
      {children}
    </span>
  )
}

/** A category on Create ticket: 76px tile, 15px name, 12px count, brand border on hover. */
export function CategoryTile({
  to,
  name,
  count,
  state,
}: {
  to: string
  name: string
  count: number
  /** Passed on to the form, as a ticket started from a closed one carries its link. */
  state?: unknown
}) {
  return (
    <Link
      to={to}
      state={state}
      className={`${CARD} flex min-h-[76px] flex-col justify-between gap-1.5 p-3.5 transition-colors hover:border-brand hover:text-text active:bg-surface-hover active:duration-0`}
    >
      <span className="text-15 font-semibold">{name}</span>
      <span className="text-12 text-text-muted">
        {count} {count === 1 ? 'item' : 'items'}
      </span>
    </Link>
  )
}

/** A choice in a card of rows (Attach equipment): 54px, a 20px radio ring, 15px name, 11px mono line. */
export function RadioRow({
  checked,
  title,
  subtitle,
  onSelect,
}: {
  checked: boolean
  title: string
  subtitle?: string
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onSelect}
      className={`flex min-h-[54px] w-full items-center gap-3 border-t border-surface-muted px-3.5 py-2 text-left text-text first:border-t-0 ${PRESSABLE}`}
    >
      <span
        aria-hidden="true"
        className={`h-5 w-5 flex-none rounded-full ${checked ? 'border-[6px] border-brand' : 'border-2 border-border-muted'}`}
      />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-15 font-semibold">{title}</span>
        {subtitle && <span className="font-mono text-11 text-text-muted">{subtitle}</span>}
      </span>
    </button>
  )
}

/** Key / value row inside a detail card (Equipment details). */
export function KeyValueRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-[45px] items-center justify-between gap-4 border-b border-surface-muted last:border-b-0">
      <span className="text-14 text-text-muted">{label}</span>
      <span className="text-right text-14 font-medium text-text">{children}</span>
    </div>
  )
}

/**
 * A list card under a heading that shows and hides it: a unit's closed tickets, the
 * directory's archived contractors. The heading is an eyebrow with a chevron and Show or
 * Hide; `label` names the group for a screen reader. The `chevron` variant is the
 * walkthrough's Past walkthroughs (WT-Home): the eyebrow alone, a chevron at the end
 * that turns over when open.
 */
export function DisclosureList({
  label,
  heading,
  defaultOpen = false,
  variant = 'show-hide',
  className = '',
  children,
}: {
  label: string
  heading: ReactNode
  defaultOpen?: boolean
  variant?: 'show-hide' | 'chevron'
  className?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  if (variant === 'chevron') {
    return (
      <section aria-label={label} className={`flex flex-none flex-col gap-1 ${className}`}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-tap items-center justify-between gap-2 text-left"
        >
          <span className="eyebrow">{heading}</span>
          <IconChevronDown
            size={16}
            className={`flex-none text-text-secondary transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </button>
        {open && <ListCard>{children}</ListCard>}
      </section>
    )
  }
  return (
    <section aria-label={label} className={`flex flex-none flex-col gap-2.5 ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="-mx-1 flex min-h-tap items-center gap-2 px-1 text-left"
      >
        <IconChevronDown
          size={18}
          className={`flex-none text-text-secondary transition-transform ${open ? '' : '-rotate-90'}`}
        />
        <span className="eyebrow flex-1">{heading}</span>
        <span className="text-14 font-semibold text-brand">{open ? 'Hide' : 'Show'}</span>
      </button>
      {open && <ListCard>{children}</ListCard>}
    </section>
  )
}
