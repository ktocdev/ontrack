# Dashboard depth round: security and code quality pass (OT-188)

The last PR of the dashboard depth round, after OT-186, as OT-179 closed the Nov 24 round. It covers OT-181 to OT-187: what each changed, where to look hardest, and how to write it up. The plan's After Phase 8 · Dashboard depth section keeps only the summary and, once done, a short "as built" note; the detail stays here.

## Scope

| PR | What changed | Kind |
| --- | --- | --- |
| OT-181 | Plan, spec and concept files in `handoff/feedback-dec-1/` | Docs |
| OT-182 | Depth tokens in `tokens.css` and `tokens.md`; `/kit` Depth section; the design-system token reader joins Prettier-wrapped values; the token editor leaves `var()` shadows alone | CSS, docs app code |
| OT-183 | `RestaurantGroup` rebuilt (neutral well, three-part heading, closed swap, pinned urgent tickets); acrylic `RestaurantSquare` (`restaurant-square` utilities in `index.css`); the URGENT badge's text | App code, CSS |
| OT-184 | `LIFTED_TICKET` on `TicketCard` and `OpsTicketCard`, `--ticket-radius` from the panel; `shadow-badge` on the URGENT tag and status pills; the Ops card's 13px meta | App code |
| OT-185 | `greeting()` in `lib/words.ts`; the dashboard's title (greeting shown, "Dashboard" for screen readers); lifted `OverflowMenu` trigger, avatar and `TabBar`; acrylic All Restaurants grid | App code |
| OT-186 | Design system re-synced: `design-system/artifact-export` (build, README, tokens) and the README's depth and wording rules | Export code, docs |
| OT-187 | "6 tickets" and the heading's accessible name; Open renamed Not started in `Pill.tsx` and `send-push`; "All Restaurants" in the picker; 17 Playwright specs | App code, Edge Function, tests |

Nothing in the round touches a migration, a policy, `can()`, auth or storage.

## Security

Small surface: mostly CSS and wording. Check these, and say so in the note even where nothing is found:

- **`send-push` (OT-187).** Only the label for the `open` status changed, but the function deploys on merge and writes email subjects and push text. Confirm the new label goes through the same escaping as before (OT-179's probe: a title with a line break, a header and markup reaches Ops as one subject line, no Cc or Bcc, markup as text) and that `e2e/stack/send-push.spec.ts` still covers it.
- **Data in CSS (OT-183, OT-185).** A restaurant's color is group data and now lands in a CSS custom property (`--sq`) inside `color-mix()` and gradients. Confirm it can only ever be a color: where it is written (Add restaurant, `RestaurantForm`'s `isHex`), what the database allows, and what a value like `red; background: url(…)` or `var(--x)` would do in a React `style` object (React sets one property, so it cannot add declarations, but say so with a test or a probe).
- **The greeting (OT-185).** `full_name` is rendered as text, never as HTML; nothing else to check unless that changes.
- **The design-system export (OT-186).** It runs at build time on the repo's own files; check it reads nothing from outside the repo and writes nothing the artifact would serve as script beyond the bundle it always served.
- **Content security policy.** No new origin in the round (fonts and images unchanged); confirm `dist/_headers` is unchanged on the preview.

## Code quality

- **`RestaurantGroup` (OT-183).** The closed and open states, the pinned list and the corner radii are spread over several class strings and inline styles. See whether the heading's two rows and the list can share one place for "closed or open" and one for the inner radius, and whether the non-toggle form (one restaurant picked) still reads clearly.
- **`LIFTED_TICKET` (OT-184).** It overrides `radius-card` with an important modifier. Decide whether the card should take a `radius` prop or read `--ticket-radius` without `!`, and whether a lifted card belongs in `Card.tsx` as a variant rather than a string.
- **The acrylic square (OT-183, OT-185).** `restaurant-square` and `restaurant-square-sm` repeat most of their recipe. See whether one utility with size variables would do, and whether the depth below 0 (pressed in), which the spec defines but nothing uses, should go or be built.
- **Token reader (OT-182).** The multi-line join in `design-system/src/tokens/source.ts` is regex over text. Check a declaration with a `;` inside a string or a comment on a continuation line, and add a test for the shape Prettier actually writes.
- **Loosened tests (OT-187).** The specs now match `tickets?`. Make sure none can match a label it shouldn't (a restaurant named with "tickets", a count of 0) and that the counts they add up still agree with leadership's Open figure.
- **Dead options.** `--restaurant-panel-mix` and `--restaurant-panel-edge-mix` (OT-172's tint) may have no reader left; remove them or keep them on purpose, with a note.

## Writing it up

As OT-179 did: fixes in their own commits (and a migration with pgTAP only if the database needs one, which this round should not), then one "The pass as built (OT-188, date)" bullet in the plan's Dashboard depth section, saying what was probed, what held, and what changed. Anything left for later goes to the plan's Risks and open items.
