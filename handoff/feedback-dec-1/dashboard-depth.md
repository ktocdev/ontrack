# Dashboard depth: the Ops dashboard's new styles (Dec 1, 2026)

The concept is `dashboard-depth.dc.html` in this folder (the canvas's "inset panels, raised tickets" frame, built on the system's tokens), and the canvas itself is the live copy: https://claude.ai/artifact/WeimYN3Pvw6TAdoxMx12pB (Shortlist page). The values below are the ones the canvas settled on. Dark is approved; light was worked out from the system's light tokens and is waiting on review (the Shortlist's "Light theme" frame), so check both on `/kit` before a screen uses them.

## The idea

Containers sit pressed into the page; what you read or tap sits raised off it. A restaurant's panel is a shallow well, its ticket cards are lifted out of it, and the header's buttons and the tab bar are lifted too. This replaces "Borders, not shadows: a card never takes a shadow" in `design/tokens.md` and the design system's README. Borders stay; the shadows are added to them.

One number sets how deep everything is, so the whole app can be dialled up or down later without touching a component.

## New tokens

| Token | Dark | Light | Used for |
| --- | --- | --- | --- |
| `--depth` | `0.25` | `0.25` | Scales every well and lift below |
| `--heading-depth` | `0.6` | `0.6` | Scales a restaurant heading's two rows |
| `--chip-depth` | `0.25` | `0.25` | Scales the restaurant square's acrylic look (negative would press it in) |
| `--badge-depth` | `0.25` | `0.25` | Scales the URGENT tag's and status pills' drop shadow |
| `--shadow-rgb` | `0 0 0` | `21 32 27` | Shadow color (light uses the text color, as `shadow-raised` does) |
| `--shadow-k` | `1` | `0.4` | Shadow strength per theme |
| `--highlight-k` | `1` | `8` | White highlight strength per theme (capped at 1) |
| `surface-well` | `#171D1B` | `#EAECE7` | A restaurant panel, and a button while it is pressed |
| `radius-group` | `8px` | | A restaurant panel |
| `radius-ticket` | `6px` | | A ticket card inside a restaurant panel (other cards keep `radius-card` 14) |

### Shadows, written with the tokens above

```css
/* Pressed in: a restaurant panel, a button while its menu is open */
--shadow-well:
  inset 0 3px 6px rgb(var(--shadow-rgb) / calc(0.55 * var(--depth) * var(--shadow-k))),
  inset 0 1px 2px rgb(var(--shadow-rgb) / calc(0.5 * var(--depth) * var(--shadow-k))),
  inset 0 -1px 0 rgb(255 255 255 / min(1, calc(0.06 * var(--depth) * var(--highlight-k)))),
  0 1px 0 rgb(255 255 255 / min(1, calc(0.04 * var(--depth) * var(--highlight-k))));

/* Lifted: a ticket card, the header's avatar and ⋯ button */
--shadow-lift:
  inset 0 1px 0 rgb(255 255 255 / min(1, calc(0.09 * var(--depth) * var(--highlight-k)))),
  0 1px 1px rgb(var(--shadow-rgb) / calc(0.4 * var(--depth) * var(--shadow-k))),
  0 4px 10px rgb(var(--shadow-rgb) / calc(0.45 * var(--depth) * var(--shadow-k)));
/* The tab bar lifts upward: the same with the two outer offsets negated (0 -1px 1px, 0 -4px 10px) */

/* A lifted surface also carries a faint sheen from the top */
--sheen-lift: linear-gradient(180deg, rgb(255 255 255 / min(1, calc(0.045 * var(--depth) * var(--highlight-k)))) 0%, transparent 60%);

/* The URGENT tag and every status pill */
--shadow-badge:
  0 1px 1px rgb(var(--shadow-rgb) / calc(0.45 * var(--badge-depth) * var(--shadow-k))),
  0 calc(1px + 2px * var(--badge-depth)) calc(2px + 5px * var(--badge-depth)) rgb(var(--shadow-rgb) / calc(0.5 * var(--badge-depth) * var(--shadow-k)));

/* A restaurant heading: the name row pressed in, the count row lifted */
--heading-name-bg: rgb(var(--shadow-rgb) / calc(0.22 * var(--heading-depth) * var(--shadow-k)));
--shadow-heading-name:
  inset 0 2px 4px rgb(var(--shadow-rgb) / calc(0.45 * var(--heading-depth) * var(--shadow-k))),
  inset 0 1px 1px rgb(var(--shadow-rgb) / calc(0.35 * var(--heading-depth) * var(--shadow-k)));
/* On var(--surface), like every lifted piece: white in light, a step above the well in dark */
--heading-count-bg: linear-gradient(180deg, rgb(255 255 255 / min(1, calc(0.035 * var(--heading-depth) * var(--highlight-k)))) 0%, rgb(255 255 255 / min(1, calc(0.01 * var(--heading-depth) * var(--highlight-k)))) 100%); /* drawn over var(--surface) */
--shadow-heading-count:
  inset 0 1px 0 rgb(255 255 255 / min(1, calc(0.06 * var(--heading-depth) * var(--highlight-k)))),
  0 1px 1px rgb(var(--shadow-rgb) / calc(0.25 * var(--heading-depth) * var(--shadow-k))),
  0 2px 5px rgb(var(--shadow-rgb) / calc(0.2 * var(--heading-depth) * var(--shadow-k)));
```

### The acrylic restaurant square

The color is data, so the look is mixed from it, scaled by `--chip-depth` (k below). Raised (k > 0):

- background: `radial-gradient(90% 60% at 32% 18%, white at 0.65k, white at 0.12k 45%, transparent 60%)`, over `linear-gradient(155deg, color mixed 28k% toward white, the color at 50%, color mixed 32k% toward black)`
- shadow: `inset 0 1px 0` white at 0.55k, `inset 0 -2px 3px` (the color 60% toward black) at 0.55k, `0 0 0 1px` black at 0.35k, `0 3px 4px` black at 0.55k, `0 1px 1px` black at 0.4k

Pressed (k < 0, not used yet): `linear-gradient(180deg, color 35k% toward black, the color at 60%, color 10k% toward white)`; shadow `inset 0 2px 3px` black at 0.6k, `inset 0 1px 1px` black at 0.5k, `inset 0 0 0 1px` black at 0.2k, `0 1px 0` white at 0.12k. At small sizes (the All restaurants 2×2 grid, 8px squares) halve the offsets and blurs. `color-mix(in srgb, var(--restaurant) …, white)` does the mixing in CSS. The concept's `chip()` and `chipSmall()` are the reference.

## The screen, piece by piece

- **Restaurant panel.** `surface-well` with `border`, `radius-group`, `shadow-well`. Neutral: the restaurant's color is the square only, not a tint (the restaurant-tint panel of OT-172 stays as an option on the canvas, not the default). 12px between panels, 14px from the screen edge
- **Restaurant heading,** one button in three parts:
  - Name row: the square at 20px (`radius-chip` 5) and the name at 18px bold in `text-secondary` (line height 1.2, nudged down 2px so it centers on the square), padding 12px 16px, `--heading-name-bg` and `--shadow-heading-name`, top corners `radius-group` − 1. The chevron (26px, 2px stroke, `text-secondary`) is at its right end, pointing down closed and up open
  - A 1px `border` divider, full width
  - Count row: "6 tickets" (OT-187; "6 open" until then) in `text` and "1 urgent" in `urgent`, both 20px semibold, the "·" in `text-secondary`; on `surface` like the ticket cards and the ⋯ button; padding 16px, at least 60px tall, `--heading-count-bg` and `--shadow-heading-count`, bottom corners `radius-group` − 1 while closed
  - Open, the divider and the count row are hidden and the tickets follow the name row on the same pressed-in background (`--heading-name-bg`), with no gap above the first ticket and 10px at the sides and bottom; the list's bottom corners are `radius-group` − 1. Tapping the name row closes it
- **Ticket card** in a panel: `surface` with `border`, `radius-ticket`, `--sheen-lift` and `shadow-lift`, 8px apart, 10px from the panel's sides and bottom. The ID in `font-mono` 12px `text-muted`, the title 16px semibold `text`, the meta line 13px `text-muted`
- **URGENT tag and status pills:** as now, plus `shadow-badge`
- **Header:** the greeting "Good morning, Bert" (`type-h1`, the person's first name) in place of "Dashboard"; the row has 10px above and below. The ⋯ button (48px, `radius-input`, `border`) is lifted with `--sheen-lift` and `shadow-lift`, and pressed (`surface-well`, `shadow-well`) while its menu is open. The avatar is lifted the same way. The concept also draws the ⋯ dots as small beads with the square's acrylic look (a canvas option, on in the concept)
- **All Restaurants** picker: its 2×2 grid of squares takes the acrylic look at the small size. Its label is "All Restaurants", in title case: the one deliberate exception to sentence case in the app (decided Dec 1, 2026), since it names the whole group like a proper name. Everything else stays sentence case, "6 tickets" included
- **Tab bar:** `surface` with `--sheen-lift` and the upward `shadow-lift`, above the list as it scrolls under
- **"2 categories hidden · Show all":** below the list as OT-176 built it, 16px above

## Reaching the other screens

The tokens and the shared pieces carry the look everywhere they are used: `shadow-lift` on every `TicketCard` and `OpsTicketCard`, `shadow-badge` on every `StatusPill` and URGENT tag, the lifted tab bar and header buttons, the acrylic `RestaurantSquare`. Walkthroughs and Equipment change only through those; their own cards keep `radius-card` and no shadow until a later round says otherwise. Leadership's restaurant list uses `RestaurantGroup`, so it gets the new heading too.

## Still open

- **A shape behind the header** (Arc or Bands, on the canvas's Shortlist page): decided later
- **Light values:** derived, waiting on review
- **Design system:** re-sync it from `main` once this round is merged, so its tokens and README match
