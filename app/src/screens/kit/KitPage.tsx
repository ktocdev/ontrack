import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { AccentPicker } from '../../components/AccentPicker'
import { Avatar } from '../../components/Avatar'
import { Button, ButtonLink, IconButton } from '../../components/Button'
import {
  Card,
  CategoryTile,
  DisclosureList,
  KeyValueRow,
  ListCard,
  ListRow,
  ListRowButton,
  ListRowLink,
  RadioRow,
  RowIcon,
} from '../../components/Card'
import { Chip, ChoiceChips, FilterButton, FilterChip } from '../../components/Chip'
import {
  CheckChoice,
  ChecklistEntries,
  ChecklistEntry,
  ChecklistGroup,
  ChecklistHelp,
  ChecklistItem,
  HowToVideo,
  InlineFix,
  TaskCard,
  TaskLabel,
} from '../../components/Checklist'
import { ClosedTicketRow, MonthHeading } from '../../components/ClosedTicketRow'
import { CodeInput, StepBars } from '../../components/CodeInput'
import { EmptyState } from '../../components/EmptyState'
import { InstallSheet } from '../../components/InstallSheet'
import { EquipmentGroup, EquipmentRow, OpenBadge, OpenNote } from '../../components/Equipment'
import { AddPhotoButton, PhotoThumb, PhotoTray } from '../../components/Photo'
import { OverflowMenu } from '../../components/Menu'
import { OpsTicketCard } from '../../components/OpsTicketCard'
import { ReorderList } from '../../components/ReorderList'
import { RestaurantPicker, RestaurantTitlePicker } from '../../components/RestaurantPicker'
import { StatusMenu } from '../../components/StatusMenu'
import {
  AddMonthRow,
  DashedAddButton,
  QuarterTaskRow,
  RotationMonthRow,
  RotationTag,
  ScheduleNote,
  YearPreview,
} from '../../components/Schedule'
import { FixRow, TaskList, TaskListEmpty, TaskRow } from '../../components/TaskRow'
import { TicketCard } from '../../components/TicketCard'
import {
  CountTile,
  FlagChip,
  FlagChips,
  FlaggedRow,
  HistoryLegend,
  HistorySquare,
  ProgressLine,
  StandingPill,
  LeftRow,
  ProgressBar,
  ProgressRing,
  SectionProgressRow,
  WalkthroughCardSkeleton,
  WalkthroughSectionRow,
  WalkthroughTicketRow,
} from '../../components/Walkthrough'
import { EquipmentMenu, TicketMenu } from '../../components/TicketMenu'
import { VisibilityToggle, Composer, ThreadEvent, ThreadMessage } from '../../components/Thread'
import { ContractorCard } from '../../components/ContractorCard'
import { CostCard } from '../../components/Cost'
import { Input, PasswordField, PasswordRules, SearchField, Select, Textarea } from '../../components/Field'
import { ErrorBanner, Notice } from '../../components/Notice'
import { RadioCard } from '../../components/RadioCard'
import {
  CountBadge,
  RoleTag,
  StatusPill,
  TabAlert,
  UrgentTag,
  WalkthroughTag,
  type PillStatus,
} from '../../components/Pill'
import { AllRestaurantsSquare, RestaurantName, RestaurantSquare } from '../../components/RestaurantName'
import {
  BackBar,
  BrandBackBar,
  CloseBar,
  Screen,
  ScreenBody,
  ScreenHeader,
  SectionLabel,
  UnderlineTabs,
} from '../../components/Screen'
import { Segmented } from '../../components/Segmented'
import { Sheet } from '../../components/Sheet'
import { Sidebar, SidebarAnchor, SidebarBrand, SidebarLink, SidebarProfile } from '../../components/Sidebar'
import {
  ButtonSpinner,
  CardFeedSkeleton,
  DetailSkeleton,
  GroupedListSkeleton,
  MetricsSkeleton,
  PeopleListSkeleton,
  Spinner,
} from '../../components/Skeleton'
import { Switch, SwitchListRow, SwitchRow } from '../../components/Switch'
import { ViewSettingFields, viewSummary, type ViewSetting } from '../../components/ViewSetting'
import { HiddenCategories } from '../../components/HiddenCategories'
import { AdminShield } from '../../components/AdminShield'
import { ThemeControl } from '../../components/ThemeControl'
import { TabBar } from '../../components/TabBar'
import { useToast } from '../../components/Toast'
import { UpdateBar } from '../../components/UpdateBar'
import {
  IconCalendar,
  IconChevronLeft,
  IconChevronRight,
  IconShieldCheck,
  IconClose,
  IconHelpCircle,
  IconPlus,
  IconQr,
  IconReopen,
  IconSearchOff,
  IconSignOut,
  IconUserPlus,
} from '../../components/icons'
import { Kpi } from '../../components/Kpi'
import { MonthStepper } from '../../components/MonthStepper'
import { ReadOnlyBanner } from '../../components/ReadOnlyBanner'
import { ViewAsBanner } from '../admin/ViewAsScreen'
import { SignedOutSheet } from '../auth/SignedOutSheet'
import { ROLE_TABS } from '../../app/roles'
import { MOCK_RESTAURANTS } from '../../auth/mock'
import { isHex, normalizeHex, presetHex, PRESETS } from '../../lib/colors'
import type { AppRole } from '../../lib/supabase'
import { useTheme } from '../../theme/useTheme'
import { ImportPartsDemo } from '../imports/ImportPartsDemo'
import { RestaurantGroupDemo } from '../ops/RestaurantGroupDemo'

/**
 * /kit: every shared component in both themes, plus links to the full-screen
 * loading and error boards. Check a new component here before a screen uses
 * it. Public, no sign-in needed.
 *
 * On a phone it is one scrolling column. From the lg breakpoint it is the
 * desktop base: a sidebar beside the screen, sections in two masonry columns,
 * the whole row capped at max-w-desktop (1440) and centered.
 */

const STATUSES: PillStatus[] = ['open', 'in_progress', 'waiting_parts', 'scheduled', 'reopened', 'closed', 'fixed']

const SECTIONS = {
  type: 'Type',
  buttons: 'Buttons',
  pills: 'Pills, tags and badges',
  restaurants: 'Restaurant names',
  avatars: 'Avatars',
  cards: 'Cards and rows',
  depth: 'Depth',
  figures: 'Figures, months and read-only',
  walkthrough: 'Walkthrough progress',
  checklist: 'Walkthrough checklist',
  controls: 'Segmented and tabs',
  choices: 'Chips, radio cards and empty',
  fields: 'Fields',
  switch: 'Switch',
  imports: 'Imports',
  overlays: 'Sheet and toast',
  loading: 'Loading',
  errors: 'Error screens',
  tabbars: 'Tab bars and sidebar',
} as const
type SectionId = keyof typeof SECTIONS

function Section({ id, children }: { id: SectionId; children: React.ReactNode }) {
  return (
    <section
      id={id}
      className="flex scroll-mt-4 flex-col gap-3 border-t border-border pt-4 lg:mb-10 lg:break-inside-avoid"
      aria-labelledby={`${id}-h`}
    >
      <h2 id={`${id}-h`} className="eyebrow">
        {SECTIONS[id]}
      </h2>
      {children}
    </section>
  )
}

const KIT_RESTAURANTS = [
  { id: 'a', name: 'Porter', color: 'var(--preset-ocean)' },
  { id: 'b', name: 'Corner Bistro', color: 'var(--preset-plum)' },
  { id: 'c', name: 'Northside Grill', color: 'var(--preset-olive)' },
]

const KIT_MONTHS = ['2026-09-01', '2026-10-01', '2026-11-01']

export function KitPage() {
  const { theme } = useTheme()
  const toast = useToast()
  const [seg, setSeg] = useState<'all' | 'foh' | 'boh'>('all')
  const [sw, setSw] = useState(true)
  const [kitInternal, setKitInternal] = useState(false)
  // Opened as the kit loads, so the new-ticket ring shows for its 5 minutes.
  const [kitOpenedAt] = useState(() => new Date().toISOString())
  const [kitOrderIds, setKitOrderIds] = useState(['a', 'b', 'c'])
  const [kitMonth, setKitMonth] = useState('2026-10-01')
  const [sheet, setSheet] = useState(false)
  const [signedOut, setSignedOut] = useState(false)
  const [install, setInstall] = useState<'available' | 'ios-manual' | null>(null)
  const [loading, setLoading] = useState(false)
  const accents = useMemo(() => PRESETS.map((p) => ({ value: presetHex(p.key), label: p.label })), [])
  const [accent, setAccent] = useState(() => presetHex(PRESETS[0]!.key))
  const [customAccent, setCustomAccent] = useState('#4d7c0f')
  const [chip, setChip] = useState(true)
  const [radio, setRadio] = useState(0)
  const [kitGroup, setKitGroup] = useState<string | null>('Refrigeration')
  const [draft, setDraft] = useState('')
  const [urgency, setUrgency] = useState<'low' | 'normal' | 'urgent'>('normal')
  const [password, setPassword] = useState('kitchen4')

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-desktop flex-1">
      <Sidebar
        label="Kit sections"
        header={
          <div className="flex flex-col gap-1">
            <span className="font-display text-22 font-bold tracking-[-0.01em]">OnTrack</span>
            <span className="text-13 text-text-muted">Component kit</span>
          </div>
        }
        footer={
          <Link to="/sign-in" className="text-14 font-semibold">
            Sign in
          </Link>
        }
      >
        {(Object.keys(SECTIONS) as SectionId[]).map((id) => (
          <SidebarAnchor key={id} href={`#${id}`}>
            {SECTIONS[id]}
          </SidebarAnchor>
        ))}
      </Sidebar>

      <Screen width="full" data-testid="kit">
        <ScreenHeader
          className="lg:px-10"
          title="Component kit"
          action={
            <span className="eyebrow" data-testid="kit-theme">
              {theme}
            </span>
          }
        >
          <ThemeControl className="lg:max-w-[360px]" />
        </ScreenHeader>

        <ScreenBody className="pb-10 lg:px-10 lg:pt-4">
          <div className="flex flex-col gap-5 lg:block lg:columns-2 lg:gap-x-10">
            <Section id="type">
              <h1 className="font-display text-30 font-bold tracking-[-0.02em]">Open tickets</h1>
              <span className="font-display text-22 font-bold tracking-[-0.01em]">Sheet title, 22</span>
              <p className="text-15 text-text-body">Body 15 on text-body. Inputs never go below 16px on a phone.</p>
              <p className="text-13 text-text-muted">Meta 13 on text-muted · OT-1042 in mono below</p>
              <span className="font-mono text-14 font-medium">OT-1042 · KP-7XW-220418 · $397.40</span>
              <span className="eyebrow">Eyebrow · 12 · 700 · 0.06em</span>
            </Section>

            <Section id="buttons">
              <Button>Primary · 52</Button>
              <Button variant="secondary">Secondary · 48</Button>
              <Button variant="danger">Delete · danger</Button>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button variant="compact" icon={<IconPlus size={18} />}>
                  Invite
                </Button>
                <Button variant="small">Search equipment</Button>
                <Button variant="ghost">Report this problem</Button>
                <Button variant="ghost-danger">Remove</Button>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button variant="medium">Ask admin for a new invite</Button>
                <Button variant="outline">Review &amp; submit</Button>
                <Button variant="done" disabled>
                  Request sent
                </Button>
              </div>
              <Button variant="secondary-danger" icon={<IconSignOut />}>
                Sign out
              </Button>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button loading={loading} onClick={() => setLoading((v) => !v)} className="w-auto">
                  {loading ? 'Saving…' : 'Toggle loading'}
                </Button>
                <Button disabled className="w-auto">
                  Disabled
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <OverflowMenu label="More options" items={[{ to: '/kit', label: 'A menu item' }]} />
                <TicketMenu displayId="OT-1042" title="Walk-in cooler not holding temp" />
                <EquipmentMenu id="kit" name="Walk-in Cooler 1" />
                <IconButton label="Back">
                  <IconChevronLeft />
                </IconButton>
                <IconButton label="Close">
                  <IconClose />
                </IconButton>
                <IconButton label="Scan QR code" framed>
                  <IconQr />
                </IconButton>
                <ButtonLink to="/kit" variant="small" className="px-3" icon={<IconCalendar />}>
                  Schedule
                </ButtonLink>
              </div>
            </Section>

            <Section id="pills">
              <div className="flex flex-wrap gap-2" data-testid="pills">
                {STATUSES.map((s) => (
                  <StatusPill key={s} status={s} />
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <UrgentTag />
                <WalkthroughTag />
                <RoleTag>Manager</RoleTag>
                <RoleTag>Ops Manager</RoleTag>
                <CountBadge count={5} />
                <CountBadge count={5} active />
                <TabAlert count={1} label="1 reopened ticket" />
              </div>
            </Section>

            <Section id="restaurants">
              <div className="flex flex-col gap-2">
                {MOCK_RESTAURANTS.map((r) => (
                  <RestaurantName key={r.id} name={r.name} color={r.color} />
                ))}
                <RestaurantName name="Porter" color="#9A6A00" variant="meta" />
                <RestaurantName name="Porter" color="#9A6A00" variant="row" />
                <span className="flex items-center gap-1.5 text-14 font-semibold">
                  <AllRestaurantsSquare colors={MOCK_RESTAURANTS.map((r) => r.color)} />
                  All Restaurants (4)
                </span>
                <span className="flex items-center gap-3 text-15 font-semibold">
                  <RestaurantSquare color={MOCK_RESTAURANTS[0]!.color} size={14} />
                  14px square, as on the Restaurants list
                </span>
              </div>
              <AccentPicker
                label="Accent color"
                hint="Presets come from the --preset-* tokens; the hue wheel opens a custom color."
                options={accents}
                value={accent}
                onChange={setAccent}
                custom={customAccent}
                onCustomChange={setCustomAccent}
                warning={isHex(normalizeHex(customAccent)) ? undefined : 'Enter a 6-digit hex code, like #C2185B.'}
              />
              <div className="overflow-hidden rounded-card border border-border">
                <CloseBar to="/kit" title="Add restaurant" />
              </div>
              <div className="overflow-hidden rounded-card border border-border">
                <CloseBar to="/kit" title="Log service" subtitle="OT-1042 · Walk-in Cooler 1" bordered={false} />
              </div>
              <div className="overflow-hidden rounded-card border border-border">
                <BackBar
                  to="/kit"
                  label="Back"
                  roomy
                  action={<span className="px-2 text-16 font-semibold text-brand">Edit</span>}
                >
                  <span className="flex flex-col gap-px">
                    <span className="text-12 text-text-secondary">Walk-in Cooler 1 · Federale’s Logan Square</span>
                    <span className="font-display text-20 font-bold text-text">Service record</span>
                  </span>
                </BackBar>
              </div>
              <div className="overflow-hidden rounded-card border border-border">
                <BrandBackBar to="/kit" label="Back" />
              </div>
              <div className="overflow-hidden rounded-card border border-border">
                <ViewAsBanner name="Maya Reyes" first="Maya" exitTo="/kit" />
              </div>
            </Section>

            <Section id="avatars">
              <div className="flex items-end gap-3">
                <Avatar name="Maya Reyes" role="manager" size={28} />
                <Avatar name="Maya Reyes" role="manager" />
                <Avatar name="Bert Velilla" role="ops" />
                <Avatar name="Lee Chen" role="leadership" />
                <Avatar name="Bert Velilla" role="you" size={28} />
                <Avatar name="Bert Velilla" role="ops" size={88} />
              </div>
              <div className="flex items-end gap-3">
                <Avatar name="Sam Patel" role="pending" size={38} />
                <Avatar name="Jordan Blake" role="expired" size={38} />
                <Avatar name="Maya Reyes" role="manager" size={38} />
                <Avatar name="Bert Velilla" role="ops" size={38} />
                <Avatar name="Lee Chen" role="leadership" size={38} />
                <Avatar name="Maya Reyes" role="manager" size={52} />
              </div>
            </Section>

            <Section id="cards">
              <div className="grid grid-cols-2 gap-2.5">
                <CategoryTile to="#" name="Refrigeration" count={9} />
                <CategoryTile to="#" name="Dishwashing" count={1} />
              </div>
              <SectionLabel>Equipment lists</SectionLabel>
              <EquipmentGroup
                name="Refrigeration"
                count={3}
                openCount={1}
                open={kitGroup === 'Refrigeration'}
                onToggle={() => setKitGroup((g) => (g === 'Refrigeration' ? null : 'Refrigeration'))}
              >
                <EquipmentRow
                  to="#"
                  name="Walk-in Cooler 1"
                  restaurant={KIT_RESTAURANTS[0]}
                  brand="Kolpak"
                  serial="KP-7XW-220418"
                  spend={{ amount: '$860.90', year: 2026 }}
                  openCount={1}
                />
                <EquipmentRow
                  to="#"
                  name="Dining Room Pendants"
                  restaurant={KIT_RESTAURANTS[1]}
                  brand="Hubbardton"
                  serial="HF-PND-4410"
                  spend={{ amount: null, year: 2026 }}
                />
                <EquipmentRow to="#" name="Walk-in Freezer" brand="Kolpak" serial="KP-9FZ-190233" />
              </EquipmentGroup>
              <EquipmentGroup
                name="Plumbing"
                count={8}
                openCount={0}
                open={kitGroup === 'Plumbing'}
                onToggle={() => setKitGroup((g) => (g === 'Plumbing' ? null : 'Plumbing'))}
              >
                <EquipmentRow name="Floor Drain Pump" brand="Zoeller" serial="ZL-M53-70188" />
              </EquipmentGroup>
              <div
                role="radiogroup"
                aria-label="Equipment"
                className="overflow-hidden rounded-card border border-border bg-surface"
              >
                <RadioRow
                  checked={radio === 0}
                  title="Walk-in Cooler 1"
                  subtitle="SN KP-7XW-220418"
                  onSelect={() => setRadio(0)}
                />
                <RadioRow checked={radio === 1} title="Walk-in Freezer" onSelect={() => setRadio(1)} />
              </div>
              <ChoiceChips
                label="Urgency"
                value={urgency}
                onChange={setUrgency}
                options={[
                  { value: 'low', label: 'Low' },
                  { value: 'normal', label: 'Normal' },
                  { value: 'urgent', label: 'Urgent' },
                ]}
              />
              <ErrorBanner title="Couldn't save yet.">Everything you entered is still here.</ErrorBanner>
              <HiddenCategoriesDemo />
              <div className="flex items-center gap-3">
                <AdminShield to="/kit" active={false} />
                <AdminShield to="/kit" active />
                <span className="text-13 text-text-secondary">Admin shield: to the admin view, and back</span>
              </div>
              <Notice tone="info">Closed tickets also appear on each piece of equipment, with their costs.</Notice>
              <Notice tone="waiting">
                <b>Reopened and sent to Ops.</b> It&apos;s back on the Ops list. You&apos;ll get a notification when
                work starts.
              </Notice>
              <Button variant="tall" icon={<IconReopen size={20} />}>
                Reopen ticket
              </Button>
              <AddPhotoButton variant="dashed" onFiles={() => undefined} />
              <div className="flex flex-col rounded-card border border-border px-3 py-1">
                <ThreadEvent text="Bert Velilla took this · status In progress" when="9:40 AM" />
                <ThreadMessage
                  who="Bert Velilla, Ops"
                  when="1h ago"
                  avatar={<Avatar name="Bert Velilla" role="ops" size={30} />}
                >
                  Refrigeration tech booked for today 2–4 PM.
                </ThreadMessage>
                <ThreadMessage who="You" when="45m ago" mine avatar={<Avatar name="Maya Reyes" size={30} />}>
                  Thanks. Lunch rush ends at 2, so that window works.
                </ThreadMessage>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <PhotoThumb alt="A photo on a message" />
                <PhotoThumb alt="A photo on your own message" tinted />
                <PhotoThumb alt="A photo on the ticket" size="ticket" />
                <PhotoTray photos={[]} reading onRemove={() => undefined} />
                <AddPhotoButton onFiles={() => undefined} />
              </div>
              <div className="overflow-hidden rounded-card border border-border">
                <Composer
                  leading={<AddPhotoButton variant="icon" onFiles={() => undefined} />}
                  label="Write an update"
                  placeholder="Write an update…"
                  value={draft}
                  onChange={setDraft}
                  onSend={() => setDraft('')}
                />
              </div>
              <TicketCard
                to="#"
                displayId="OT-1042"
                title="Walk-in cooler not holding temp"
                status="in_progress"
                walkthrough
                place="Back of House · Refrigeration · Walk-in Cooler 1"
                who="Bert Velilla is on it"
                when="Updated 1h ago"
              />
              <TicketCard
                displayId="OT-1031"
                title="Bar sink draining slowly"
                status="scheduled"
                statusLabel="Scheduled Thu"
                place="Front of House · Plumbing · Bar sink 2"
                restaurant={{ name: 'Porter', color: 'var(--preset-ocean)' }}
                who="Not picked up yet"
                when="Created 3h ago"
              />
              <TicketCard
                displayId="OT-1037"
                title="Patio string lights out, east side"
                status="waiting_parts"
                place="FOH · Lighting · $86.00 logged"
              />
              <RestaurantPicker
                restaurants={[
                  { id: 'a', name: 'Porter', color: 'var(--preset-ocean)' },
                  { id: 'b', name: 'Corner Bistro', color: 'var(--preset-plum)' },
                ]}
                selectedId={null}
                onSelect={() => toast.show('Restaurant picked.')}
              />
              <RestaurantPicker
                chip
                restaurants={[
                  { id: 'a', name: 'Porter', color: 'var(--preset-ocean)' },
                  { id: 'b', name: 'Corner Bistro', color: 'var(--preset-plum)' },
                ]}
                selectedId="a"
                onSelect={() => toast.show('Restaurant picked.')}
              />
              <RestaurantTitlePicker
                restaurants={[
                  { id: 'a', name: 'Federale’s Logan Square', color: 'var(--preset-plum)' },
                  { id: 'b', name: 'Porter', color: 'var(--preset-ocean)' },
                ]}
                selected={{ id: 'a', name: 'Federale’s Logan Square', color: 'var(--preset-plum)' }}
                onSelect={() => toast.show('Restaurant picked.')}
              />
              <VisibilityToggle internal={kitInternal} onChange={setKitInternal} />
              <ThreadMessage
                internal
                mine
                who="You"
                when="50m ago"
                avatar={<Avatar name="Bert Velilla" role="ops" size={30} />}
              >
                Coldline quoted $185 for the diagnostic.
              </ThreadMessage>
              <StatusMenu
                value="in_progress"
                valueLabel="In progress"
                options={['open', 'in_progress', 'waiting_parts', 'scheduled']}
                onPick={() => toast.show('Status picked.')}
                actions={[
                  { label: 'Take this over', onSelect: () => toast.show('Taken.') },
                  { label: 'Close ticket', onSelect: () => toast.show('Closing.') },
                ]}
              />
              <ReorderList
                label="Restaurants in order"
                items={kitOrderIds.map((id) => KIT_RESTAURANTS.find((r) => r.id === id)!)}
                onChange={setKitOrderIds}
              />
              <ReorderList
                label="Items in order"
                items={[
                  { id: 'k1', name: 'Outlets', detail: 'Electrical' },
                  { id: 'k2', name: 'Light bulbs', detail: 'Electrical' },
                  { id: 'k3', name: 'Floor drains', detail: 'Plumbing' },
                ]}
                onChange={() => toast.show('Order changed.')}
              />
              <MonthHeading label="October · 9 closed" total="$2,418.60" />
              <Card className="overflow-hidden rounded-input">
                <ClosedTicketRow
                  to="#"
                  title="Ice machine scale buildup"
                  displayId="OT-1036"
                  restaurant={KIT_RESTAURANTS[0]}
                  date="Oct 17"
                  cost="$310.00"
                />
                <ClosedTicketRow
                  to="#"
                  title="Booth 12 upholstery torn"
                  displayId="OT-1028"
                  restaurant={KIT_RESTAURANTS[0]}
                  date="Oct 15"
                  cost="$420.00"
                />
              </Card>
              <RestaurantGroupDemo restaurants={KIT_RESTAURANTS} />
              <OpsTicketCard
                to="#"
                displayId="OT-0988"
                title="Door gasket torn"
                status="reopened"
                meta="BOH · Refrigeration · 2h ago"
              />
              <OpsTicketCard
                to="#"
                displayId="OT-1042"
                title="Walk-in cooler not holding temp"
                status="in_progress"
                urgent
                walkthrough
                meta="BOH · Refrigeration · 1h ago"
                worker="Bert Velilla"
              />
              <OpsTicketCard
                to="#"
                displayId="OT-1051"
                title="Ice machine leaking"
                status="open"
                meta="BOH · Refrigeration · just now"
                createdAt={kitOpenedAt}
              />
              <OpsTicketCard
                to="#"
                displayId="OT-1044"
                title="Dish machine not reaching rinse temp"
                status="open"
                urgent
                restaurant={{ name: 'Porter', color: 'var(--preset-ocean)' }}
                meta="BOH · Dishwashing · 25m ago"
              />
              <TicketCard
                to="#"
                displayId="OT-1051"
                title="Ice machine leaking"
                status="open"
                place="Back of House · Refrigeration · Ice machine"
                who="Not picked up yet"
                when="Created just now"
                createdAt={kitOpenedAt}
              />
              <TaskList>
                <TaskRow
                  title="Replace 2 bulbs over booths 4–6"
                  meta="Oct walkthrough · FOH › Electrical › Light bulbs"
                  tag={<WalkthroughTag />}
                  done={false}
                  onToggle={() => toast.show('Row checked.')}
                  onDelete={() => toast.show('Row deleted.')}
                />
                <TaskRow
                  title="Clear boxes from utility closet"
                  meta="Q4 task · Organize utility areas"
                  tag={<WalkthroughTag />}
                  restaurant={{ name: 'Porter', color: 'var(--preset-ocean)' }}
                  done={false}
                  onToggle={() => toast.show('Row checked.')}
                  onDelete={() => toast.show('Row deleted.')}
                />
                <TaskRow
                  title="Clean the grease under the prep table"
                  meta="Added by Maya · Nov 6"
                  done={false}
                  onToggle={() => toast.show('Row checked.')}
                  onDelete={() => toast.show('Row deleted.')}
                />
                <TaskRow
                  title="Replace the bulb over table 4"
                  note="It’s the 2-pin kind, spares are in the office."
                  meta="From Bert · Nov 18 · Pendant light, bar"
                  from={{ label: 'Handed back from OT-1042', to: '#' }}
                  done={false}
                  onToggle={() => toast.show('Row checked.')}
                  onDelete={() => toast.show('Row deleted.')}
                />
                <TaskRow
                  title="Re-glue trim on pass shelf"
                  meta="Oct walkthrough · BOH › Electrical › Feature · Completed"
                  tag={<WalkthroughTag />}
                  done
                  onToggle={() => toast.show('Row unchecked.')}
                />
              </TaskList>
              <TaskListEmpty>Nothing left to fix. Checked-off tasks are under Closed.</TaskListEmpty>
              <TaskList>
                <FixRow
                  title="Replace 2 bulbs over booths 4–6"
                  where="FOH › Electrical › Light bulbs"
                  meta="Added Oct 23 by Maya"
                  state={{ kind: 'open' }}
                  onConvert={() => toast.show('Convert to ticket.')}
                />
                <FixRow
                  title="Tighten wobbly 2-top at table 14"
                  where="FOH › Aesthetics › Surfaces and seating"
                  meta="Converted by you · Added Oct 23 by Maya"
                  restaurant={{ name: 'Porter', color: 'var(--preset-ocean)' }}
                  state={{ kind: 'ticket', displayId: 'OT-1058', to: '#' }}
                />
                <FixRow
                  title="Re-glue trim on pass shelf"
                  meta="Fixed Oct 22 by Maya · added Oct 21"
                  state={{ kind: 'fixed' }}
                />
              </TaskList>
              <ListCard>
                <ListRow
                  leading={<Avatar name="Sam Patel" role="manager" />}
                  title="Sam Patel"
                  subtitle="Invite pending · sent 2 days ago"
                  trailing={<RoleTag>Manager</RoleTag>}
                />
                <ListRowLink
                  to="#"
                  leading={<Avatar name="Bert Velilla" role="ops" />}
                  title="Bert Velilla"
                  subtitle="All restaurants"
                  trailing={<RoleTag>Ops Manager</RoleTag>}
                />
                <ListRowButton
                  onClick={() => toast.show('Row pressed.')}
                  leading={
                    <RowIcon>
                      <IconHelpCircle />
                    </RowIcon>
                  }
                  title="Help center"
                  subtitle="Common questions and ways to reach support"
                  trailing={<IconChevronRight className="text-text-muted" />}
                />
              </ListCard>
              <DisclosureList label="Archived contractors" heading="Archived · 2">
                <ListRow title="Lakeview Plumbing" subtitle="Plumbing" />
                <ListRow title="Old Town Signs" subtitle="Decorations · Lighting" />
              </DisclosureList>
              <Notice>Profile saved.</Notice>
              <Card className="px-3.5">
                <KeyValueRow label="Brand">Kolpak</KeyValueRow>
                <KeyValueRow label="Serial number">
                  <span className="font-mono">KP-7XW-220418</span>
                </KeyValueRow>
                <KeyValueRow label="Installed">Mar 2022</KeyValueRow>
              </Card>
              <ContractorCard
                name="Coldline Refrigeration"
                trades={['Refrigeration', 'HVAC']}
                preferred
                contact="Rosa Alvarez"
                visits="11 visits · last Oct 19, 2026"
                spend="$4,812"
                phone="(312) 555-0187"
                to="#"
              />
              <ContractorCard
                name="Brightway Electric"
                trades={['Electrical']}
                warning="Insurance expires Nov 1"
                contact="Tina Nguyen"
                visits="6 visits · last Oct 8, 2026"
                spend="$2,140"
                phone="(773) 555-0133"
              />
            </Section>

            <Section id="depth">
              <SectionLabel>A well with a lifted card (shadow-well, shadow-lift)</SectionLabel>
              <div className="flex flex-col gap-2 rounded-group border border-border bg-surface-well p-2.5 shadow-well">
                <div className="flex flex-col gap-1.5 rounded-ticket border border-border bg-surface bg-[image:var(--sheen-lift)] p-3.5 shadow-lift">
                  <span className="font-mono text-12 font-medium text-text-muted">OT-1042</span>
                  <span className="text-16 font-semibold">Walk-in cooler not holding temp</span>
                </div>
              </div>
              <SectionLabel>A heading's rows (heading-name-bg, heading-count-bg)</SectionLabel>
              <div className="flex flex-col overflow-hidden rounded-group border border-border bg-surface-well shadow-well">
                <div className="bg-[color:var(--heading-name-bg)] px-4 py-3 text-18 font-bold text-text-secondary shadow-heading-name">
                  Pressed in
                </div>
                <div className="h-px bg-border" />
                <div className="bg-surface bg-[image:var(--heading-count-bg)] px-4 py-4 text-20 font-semibold shadow-heading-count">
                  Lifted
                </div>
              </div>
              <SectionLabel>Lifted, pressed and a badge (shadow-lift, shadow-well, shadow-badge)</SectionLabel>
              <div className="flex items-center gap-3">
                <span className="flex h-12 min-w-12 items-center justify-center rounded-input border border-border bg-surface bg-[image:var(--sheen-lift)] px-3 text-12 shadow-lift">
                  Lifted
                </span>
                <span className="flex h-12 min-w-12 items-center justify-center rounded-input border border-border bg-surface-well px-3 text-12 shadow-well">
                  Pressed
                </span>
                <span className="rounded-chip bg-urgent px-[7px] py-1 text-11 font-bold text-white shadow-badge">
                  URGENT
                </span>
              </div>
            </Section>

            <Section id="figures">
              <SectionLabel>Figures (Overview, contractor page)</SectionLabel>
              <div className="grid grid-cols-2 gap-2">
                <Kpi size="large" value="14" label="Open tickets" />
                <Kpi size="large" value="3" label="Urgent" tone="urgent" />
                <Kpi size="large" value="$2,418.60" label="Spend · October" />
                <Kpi size="large" value="No data" label="Avg. time to close" tone="muted" />
                <Kpi wide value="$4,812.00" label="Spend · 2026" />
                <Kpi value="11" label="Visits · 2026" />
                <Kpi size="small" value="Oct 19, 2026" label="Last visit" />
              </div>
              <SectionLabel>Month stepper</SectionLabel>
              <MonthStepper
                month={kitMonth}
                line="1 of 4 submitted"
                older={KIT_MONTHS[KIT_MONTHS.indexOf(kitMonth) - 1]}
                newer={KIT_MONTHS[KIT_MONTHS.indexOf(kitMonth) + 1]}
                onGo={setKitMonth}
              />
              <SectionLabel>Read-only banner (leadership)</SectionLabel>
              <ReadOnlyBanner />
            </Section>
            <Section id="walkthrough">
              <ProgressBar good={16} inhouse={2} tickets={2} total={50} label="20 of 50 checks done" />
              <ProgressBar good={44} inhouse={3} tickets={3} total={50} label="50 of 50 checks done" />
              <div className="flex items-center gap-3">
                <ProgressRing done={0} total={24} />
                <ProgressRing done={4} total={24} />
                <ProgressRing done={16} total={24} />
                <ProgressRing done={24} total={24} />
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <FlagChips tickets={2} fixes={1} />
                <FlagChip tone="good">All good</FlagChip>
                <FlagChip tone="missed">Not done</FlagChip>
              </div>
              <ProgressLine done={20} total={50} label="20 of 50 checks done" />
              <div className="flex flex-wrap items-center gap-1.5">
                <StandingPill standing="not_started" />
                <StandingPill standing="in_progress" />
                <StandingPill standing="in_progress" progress="40%" />
                <StandingPill standing="on_time" submitted="Oct 18" />
                <StandingPill standing="missed" />
              </div>
              <div className="overflow-hidden rounded-card border border-border bg-surface">
                <div className="flex items-center gap-3 px-3.5 py-3">
                  <HistorySquare standing="on_time" label="On time" />
                  <HistorySquare standing="late" label="Late" />
                  <HistorySquare standing="missed" label="Missed" />
                  <HistorySquare standing="in_progress" label="In progress" />
                </div>
                <HistoryLegend />
              </div>
              <div className="overflow-hidden rounded-card border border-border bg-surface">
                <SectionProgressRow name="Back of House" done={16} total={24} />
                <SectionProgressRow name="Q4 tasks" done={0} total={2} />
              </div>
              <ScheduleNote kind="group">
                <b>Group schedule.</b> Every restaurant uses this unless it has its own. Used by Federale’s Logan
                Square, Porter and Federale’s West Loop.
              </ScheduleNote>
              <ScheduleNote
                kind="own"
                action={
                  <Button variant="small" className="self-start">
                    Switch back to group schedule
                  </Button>
                }
              >
                <b>Ranalli’s Logan Square has its own schedule,</b> Ranalli’s. Changes to the group schedule won’t
                affect it.
              </ScheduleNote>
              <div className="overflow-hidden rounded-card border border-border bg-surface">
                <RotationMonthRow
                  letter="A"
                  tone={1}
                  name="Kitchen + Exterior"
                  detail="A closer look · 48 checks"
                  onEdit={() => {}}
                />
                <RotationMonthRow
                  letter="B"
                  tone={2}
                  name="Back of House + Front of House"
                  detail="Full walkthrough · 48 checks"
                  onEdit={() => {}}
                />
                <RotationMonthRow letter="C" tone={3} name="Exterior + Storage" detail="A closer look · 28 checks" />
                <AddMonthRow onAdd={() => {}} />
              </div>
              <div className="overflow-hidden rounded-card border border-border bg-surface">
                <YearPreview
                  year={2026}
                  months={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(
                    (name, i) => ({
                      name,
                      letter: i % 2 ? 'B' : 'A',
                      tone: i % 2 ? 2 : 1,
                      now: i === 10,
                      label: `${name}: ${i % 2 ? 'BOH + FOH' : 'Kitchen + Exterior'}`,
                    }),
                  )}
                  legend={[
                    { letter: 'A', tone: 1, name: 'Kitchen + Exterior' },
                    { letter: 'B', tone: 2, name: 'BOH + FOH' },
                  ]}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <RotationTag own={false}>Group</RotationTag>
                <RotationTag own>Ranalli’s · 3-month</RotationTag>
              </div>
              <div className="overflow-hidden rounded-card border border-border bg-surface">
                <QuarterTaskRow
                  name="Organize utility areas"
                  meta="Directions · video"
                  tag={{ kind: 'changed', label: 'Changed for Ranalli’s Logan Square' }}
                  onEdit={() => {}}
                  onRemove={() => {}}
                />
                <QuarterTaskRow
                  name="Degrease BOH floors"
                  meta="Directions"
                  tag={{ kind: 'group', label: 'All restaurants' }}
                  onEdit={() => {}}
                  onRemove={() => {}}
                />
                <QuarterTaskRow
                  name="Clean the pizza oven flue"
                  meta="Directions"
                  tag={{ kind: 'own', label: 'Only Ranalli’s Logan Square' }}
                  onEdit={() => {}}
                />
                <QuarterTaskRow
                  name="Patio heater test"
                  meta="Directions"
                  action={{ label: 'Restore', onClick: () => {} }}
                />
              </div>
              <DashedAddButton onClick={() => {}}>Add Q4 task for all restaurants</DashedAddButton>
              <div className="overflow-hidden rounded-card border border-border bg-surface">
                <FlaggedRow
                  to="/kit"
                  kind="ticket"
                  title="Outlets"
                  meta={
                    <>
                      <span className="font-mono">OT-1051</span> · BOH › Electrical
                    </>
                  }
                  status="in_progress"
                />
                <FlaggedRow
                  kind="inhouse"
                  title="Re-glue trim on pass shelf"
                  meta="BOH › Electrical › Feature"
                  status="fixed"
                />
              </div>
              <div className="overflow-hidden rounded-card border border-border bg-surface [&>*:last-child]:border-b-0">
                <WalkthroughSectionRow to="/kit" name="Back of House" done={16} total={24} tickets={2} fixes={1} />
                <WalkthroughSectionRow to="/kit" name="Front of House" done={4} total={24} tickets={0} fixes={0} />
                <WalkthroughSectionRow name="Q4 location tasks" done={2} total={2} tickets={1} fixes={1} />
              </div>
              <DisclosureList label="Past walkthroughs" heading="Past walkthroughs" variant="chevron" defaultOpen>
                <ListRow
                  title="Sep"
                  subtitle="Kitchen + Exterior"
                  trailing={<FlagChip tone="ticket">5 tickets</FlagChip>}
                />
              </DisclosureList>
              <div className="grid grid-cols-3 gap-2">
                <CountTile tone="good" count={41} label="Good" />
                <CountTile
                  tone="inhouse"
                  count={4}
                  label="In-house"
                  to="/kit"
                  ariaLabel="4 in-house fixes, view and manage all"
                />
                <CountTile tone="ticket" count={5} label="Tickets" to="/kit" ariaLabel="5 tickets, view and edit all" />
              </div>
              <Notice tone="warn">
                <b>30 of 50 checks are still to do.</b> You can submit now, or go back and finish them first.
              </Notice>
              <div className="overflow-hidden rounded-control border border-border bg-surface">
                <LeftRow to="/kit" name="Back of House" left={8} />
                <LeftRow to="/kit" name="Q4 location tasks" left={2} />
              </div>
              <div className="overflow-hidden rounded-card border border-border bg-surface">
                <WalkthroughTicketRow
                  compact
                  to="/kit"
                  displayId="OT-1051"
                  title="Outlets"
                  where="BOH › Electrical"
                  status="in_progress"
                />
                <WalkthroughTicketRow
                  to="/kit"
                  displayId="OT-1051"
                  urgent
                  title="Scorch marks on prep line outlet"
                  where="BOH › Electrical › Outlets"
                  status="in_progress"
                />
              </div>
              <WalkthroughCardSkeleton />
            </Section>

            <Section id="checklist">
              <ChecklistHelp />
              <ChecklistGroup
                name="Electrical"
                done={2}
                total={3}
                open
                onToggle={() => undefined}
                flags={<FlagChips tickets={1} fixes={1} />}
              >
                <ChecklistItem
                  name="Light bulbs"
                  choices={
                    <>
                      <CheckChoice tone="good" lit aria-pressed>
                        Good
                      </CheckChoice>
                      <CheckChoice tone="inhouse" lit={false}>
                        In-house
                      </CheckChoice>
                      <CheckChoice tone="ticket" lit={false}>
                        Ticket
                      </CheckChoice>
                    </>
                  }
                />
                <ChecklistItem
                  name="Outlets"
                  choices={
                    <>
                      <CheckChoice tone="inhouse" lit>
                        In-house
                      </CheckChoice>
                      <CheckChoice tone="ticket" lit>
                        Ticket
                      </CheckChoice>
                    </>
                  }
                >
                  <ChecklistEntries>
                    <ChecklistEntry kind="fix" to="#">
                      Replaced cracked cover plate by mop sink
                    </ChecklistEntry>
                    <ChecklistEntry kind="ticket" label="OT-1051" urgent to="#">
                      Scorch marks on prep line outlet
                    </ChecklistEntry>
                    <ChecklistEntry kind="fix" done>
                      Re-glue trim on pass shelf
                    </ChecklistEntry>
                  </ChecklistEntries>
                </ChecklistItem>
                <ChecklistItem
                  name="Feature"
                  choices={
                    <>
                      <CheckChoice tone="good" lit={false}>
                        Good
                      </CheckChoice>
                      <CheckChoice tone="inhouse" lit={false}>
                        In-house
                      </CheckChoice>
                      <CheckChoice tone="ticket" lit={false}>
                        Ticket
                      </CheckChoice>
                    </>
                  }
                >
                  <ChecklistEntries>
                    <InlineFix
                      item="Feature"
                      saving={false}
                      autoFocus={false}
                      onAdd={() => undefined}
                      onCancel={() => undefined}
                    />
                  </ChecklistEntries>
                </ChecklistItem>
              </ChecklistGroup>
              <ChecklistGroup name="Plumbing" done={3} total={3} open={false} onToggle={() => undefined}>
                {null}
              </ChecklistGroup>
              <TaskCard
                title="Organize utility areas"
                status={<FlagChip tone="missed">To do</FlagChip>}
                open
                onToggle={() => undefined}
              >
                <TaskLabel>Directions</TaskLabel>
                <p className="text-14 leading-[1.55] text-text-body">
                  Clear at least 3 feet in front of the electrical panel and the water heater.
                </p>
                <HowToVideo url="https://example.com/how-to" task="Organize utility areas" />
                <TaskLabel>Result</TaskLabel>
                <div className="flex gap-1">
                  <CheckChoice tone="good" lit={false} className="min-h-11 flex-1 text-13">
                    Good
                  </CheckChoice>
                  <CheckChoice tone="inhouse" lit={false} className="min-h-11 flex-1 text-13">
                    In-house
                  </CheckChoice>
                  <CheckChoice tone="ticket" lit={false} className="min-h-11 flex-1 text-13">
                    Ticket
                  </CheckChoice>
                </div>
              </TaskCard>
              <TaskCard
                title="Degrease BOH floors"
                status={<FlagChip tone="good">Done</FlagChip>}
                open={false}
                onToggle={() => undefined}
              >
                {null}
              </TaskCard>
            </Section>

            <Section id="controls">
              <Segmented
                label="Area"
                value={seg}
                onChange={setSeg}
                size="sm"
                options={[
                  { value: 'all', label: 'All · 5' },
                  { value: 'foh', label: 'Front · 2' },
                  { value: 'boh', label: 'Back · 3' },
                ]}
              />
              <UnderlineTabs
                label="Example tabs"
                items={[
                  { to: '/kit', label: <>Open · 14</>, end: true },
                  {
                    to: '/kit#controls',
                    label: (
                      <>
                        Closed <TabAlert count={1} label="1 reopened" />
                      </>
                    ),
                  },
                ]}
              />
            </Section>

            <Section id="choices">
              <div className="flex flex-wrap items-center gap-2">
                <FilterButton count={0} />
                <FilterButton count={2} />
                <OpenBadge count={1} />
                <OpenBadge count={1} compact />
                <OpenNote count={1} />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <FilterChip label="Back of House" onRemove={() => {}} />
                <FilterChip label="Refrigeration" onRemove={() => {}} />
              </div>
              <div className="flex flex-wrap gap-2">
                <Chip selected={chip} onClick={() => setChip(true)}>
                  All · 42
                </Chip>
                <Chip selected={!chip} onClick={() => setChip(false)}>
                  Pending · 3
                </Chip>
              </div>
              <div className="flex flex-wrap gap-2">
                <Chip tone="pick" selected={chip} onClick={() => setChip(true)}>
                  Federale’s West Loop
                </Chip>
                <Chip tone="pick" selected={!chip} onClick={() => setChip(false)}>
                  Porter
                </Chip>
                <Chip tone="pick" selected={false} disabled>
                  Disabled
                </Chip>
              </div>
              <div role="radiogroup" aria-label="Example role" className="flex flex-col gap-2">
                <RadioCard
                  checked={radio === 0}
                  title="Restaurant manager"
                  subtitle="Creates tickets for their restaurant(s)"
                  onSelect={() => setRadio(0)}
                />
                <RadioCard
                  checked={radio === 1}
                  title="Operations manager"
                  subtitle="Works tickets, logs costs and contractors"
                  onSelect={() => setRadio(1)}
                />
              </div>
              <div className="flex rounded-card border border-border">
                <EmptyState
                  icon={<IconUserPlus size={30} />}
                  title="It's just you so far"
                  body="An empty list says what belongs here and how to add it."
                >
                  <Button variant="medium" className="w-full" icon={<IconPlus size={18} />}>
                    Invite people
                  </Button>
                </EmptyState>
              </div>
              <div className="flex rounded-card border border-border">
                <EmptyState
                  tone="neutral"
                  titleSize={20}
                  icon={<IconSearchOff size={30} />}
                  title='No open tickets match "freezer"'
                  body="A neutral disc when the list is empty because of a search."
                >
                  <Button variant="small" className="w-full">
                    Clear search
                  </Button>
                </EmptyState>
              </div>
            </Section>

            <Section id="fields">
              <Input label="Your name" placeholder="First and last" />
              <StepBars step={2} />
              <CodeInput id="kit-code" label="Verification code" value="4829" onChange={() => undefined} />
              <CodeInput
                id="kit-backup"
                label="Backup code"
                mode="backup"
                size={26}
                value=""
                onChange={() => undefined}
                error="That code isn't right, or it has been used."
              />
              <div className="flex flex-col gap-2.5">
                <PasswordField
                  label="Create password"
                  autoComplete="off"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <PasswordRules password={password} />
              </div>
              <Input
                label="Email"
                type="email"
                defaultValue="maya.reyes@example.com"
                readOnly
                hint="Managed by your admin."
              />
              <PasswordField label="Create password" error="At least 12 characters." />
              <Textarea label="Description" placeholder="What is happening?" />
              <Select label="Contractor company" defaultValue="coldline">
                <option value="coldline">Coldline Refrigeration</option>
                <option value="northstar">Northstar HVAC</option>
              </Select>
              <CostCard
                rows={[
                  { label: 'Labor', value: '$120.00', onChange: () => undefined },
                  { label: 'Parts', value: '$212.40', onChange: () => undefined },
                  { label: 'Trip / call-out fee', value: '$65.00', onChange: () => undefined },
                ]}
                total="$397.40"
              />
              <CostCard
                rows={[
                  { label: 'Labor', value: '$120.00', onChange: () => undefined },
                  { label: 'Parts', value: '12.345', onChange: () => undefined, invalid: true },
                ]}
                total={null}
              />
              <SearchField label="Search equipment" placeholder="Name, brand or serial number" />
              <SearchField
                label="Search tickets"
                value="freezer"
                onChange={() => undefined}
                onClear={() => undefined}
              />
            </Section>

            <Section id="switch">
              <div className="flex items-center gap-3">
                <Switch checked={sw} onCheckedChange={setSw} label="Example" />
                <Switch checked={!sw} onCheckedChange={(v) => setSw(!v)} label="Example inverse" />
              </div>
              <Card className="px-3.5">
                <SwitchRow
                  title="Preferred contractor"
                  subtitle="Shows first in the directory"
                  checked={sw}
                  onCheckedChange={setSw}
                  label="Preferred contractor"
                />
              </Card>
              <ListCard>
                <SwitchListRow
                  title="All"
                  subtitle="Notify off · Hidden · 1 set on its own"
                  expanded={!sw}
                  onOpen={() => setSw(!sw)}
                  checked={false}
                  onCheckedChange={() => undefined}
                  label="All of Back of House"
                />
                <SwitchListRow
                  title="Refrigeration"
                  subtitle={sw ? 'Notify all · Shown' : 'Notify off · Hidden'}
                  onOpen={() => toast.show('Opens the sheet with more settings.')}
                  checked={sw}
                  onCheckedChange={setSw}
                  label="Refrigeration"
                />
              </ListCard>
              <SectionLabel>View setting (My categories, a job title&apos;s starting view)</SectionLabel>
              <ViewSettingDemo />
            </Section>

            <Section id="imports">
              <ImportPartsDemo />
            </Section>

            <Section id="overlays">
              <div className="flex flex-wrap gap-2.5">
                <Button variant="secondary" className="w-auto" onClick={() => setSheet(true)}>
                  Open sheet
                </Button>
                <Button
                  variant="secondary"
                  className="w-auto"
                  onClick={() => toast.show('Defaults updated. 3 people were notified.')}
                >
                  Show toast
                </Button>
                <Button
                  variant="secondary"
                  className="w-auto"
                  onClick={() =>
                    toast.show('In-house task deleted.', { label: 'Undo', onClick: () => toast.show('Restored.') })
                  }
                >
                  Toast with action
                </Button>
                <Button variant="secondary" className="w-auto" onClick={() => setSignedOut(true)}>
                  Signed out sheet
                </Button>
                <Button variant="secondary" className="w-auto" onClick={() => setInstall('available')}>
                  Install (Android)
                </Button>
                <Button variant="secondary" className="w-auto" onClick={() => setInstall('ios-manual')}>
                  Install (iPhone)
                </Button>
              </div>
              <InstallSheet
                open={install !== null}
                onOpenChange={(isOpen) => !isOpen && setInstall(null)}
                state={install ?? 'available'}
                onInstall={() => {
                  setInstall(null)
                  toast.show('Install sheet would open.')
                }}
              />
              <SignedOutSheet
                open={signedOut}
                email="maya.reyes@example.com"
                name="Maya Reyes"
                onSignIn={async () => {
                  setSignedOut(false)
                  return null
                }}
                onNotMe={() => setSignedOut(false)}
              />
              <Sheet
                open={sheet}
                onOpenChange={setSheet}
                title="Save 2 changes?"
                description="Defaults change for everyone with these roles. People are notified."
              >
                <Button onClick={() => setSheet(false)}>Save changes</Button>
                <Button variant="secondary" onClick={() => setSheet(false)}>
                  Cancel
                </Button>
              </Sheet>
            </Section>

            <Section id="loading">
              <div className="flex items-center gap-4">
                <Spinner />
                <span className="inline-flex items-center gap-2 rounded-input bg-brand-fill px-4 py-3 text-15 font-bold text-on-brand">
                  <ButtonSpinner /> Saving…
                </span>
              </div>
              <UpdateBar fixed={false} updating={false} onUpdate={() => toast.show('Updating.')} />
              <UpdateBar fixed={false} updating onUpdate={() => undefined} />
              <CardFeedSkeleton count={2} />
              <GroupedListSkeleton rows={2} groups={2} />
              <PeopleListSkeleton count={3} />
              <MetricsSkeleton />
              <DetailSkeleton keys={['Name', 'Brand', 'Model']} />
              <SectionLabel>Full screens</SectionLabel>
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink to="/kit/loading/spinner" variant="small">
                  Centered spinner
                </ButtonLink>
                <ButtonLink to="/kit/loading/scan" variant="small">
                  QR lookup
                </ButtonLink>
              </div>
            </Section>

            <Section id="errors">
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink to="/kit/errors/invite-expired" variant="small">
                  Invite expired
                </ButtonLink>
                <ButtonLink to="/kit/errors/reset-expired" variant="small">
                  Reset expired
                </ButtonLink>
                <ButtonLink to="/kit/errors/404" variant="small">
                  404
                </ButtonLink>
                <ButtonLink to="/kit/errors/403" variant="small">
                  403
                </ButtonLink>
                <ButtonLink to="/kit/errors/500" variant="small">
                  500
                </ButtonLink>
              </div>
            </Section>

            <Section id="tabbars">
              <div className="flex flex-col gap-3">
                {(Object.keys(ROLE_TABS) as AppRole[]).map((role) => (
                  <div key={role} className="overflow-hidden rounded-card border border-border">
                    <TabBar label={ROLE_TABS[role].label} items={ROLE_TABS[role].items} inset={false} />
                  </div>
                ))}
              </div>
              <p className="text-13 text-text-muted">
                Tabs link to the real routes; <Link to="/sign-in">sign in</Link> first to use them.
              </p>
              <p className="text-13 text-text-muted">
                From 768 px the sidebar takes the tab bar&apos;s place, on detail screens too. Its pieces:
              </p>
              <div
                className="flex w-sidebar max-w-full flex-col gap-6 rounded-card border border-border px-4 py-6"
                data-testid="kit-sidebar"
              >
                <div className="px-3">
                  <SidebarBrand group="4C | Four Corners" />
                </div>
                <nav aria-label="Sidebar sample" className="flex flex-col gap-0.5">
                  {ROLE_TABS.ops.items.map(({ to, label, icon, end, also }) => (
                    <SidebarLink key={to} to={to} end={end} also={also} icon={icon}>
                      {label}
                    </SidebarLink>
                  ))}
                  <div className="mt-3 border-t border-border pt-3">
                    <SidebarLink to="/admin/users" icon={IconShieldCheck}>
                      Admin
                    </SidebarLink>
                  </div>
                </nav>
                <SidebarProfile to="/profile" name="Rosa Delgado" role="ops" subtitle="Ops manager" />
                <div className="flex flex-col gap-0.5 border-t border-border pt-3">
                  <span className="eyebrow px-3 pb-1">Inert, under View as</span>
                  {ROLE_TABS.manager.items.map(({ to, label, icon, end }) => (
                    <SidebarLink key={to} to={to} icon={icon} inert current={!!end}>
                      {label}
                    </SidebarLink>
                  ))}
                </div>
              </div>
            </Section>
          </div>
        </ScreenBody>
      </Screen>
    </div>
  )
}

/** A list's "N hidden · Show all" line (OT-118), both ways. */
function HiddenCategoriesDemo() {
  const [showAll, setShowAll] = useState(false)
  return (
    <HiddenCategories
      count={3}
      names={{ areas: ['IT'], categories: ['Plumbing', 'Bar'] }}
      showAll={showAll}
      onShowAll={setShowAll}
    />
  )
}

function ViewSettingDemo() {
  const [view, setView] = useState<ViewSetting>({ notify: 'urgent', shown: false })
  return (
    <Card className="flex flex-col gap-1.5 px-3.5 py-3">
      <span className="text-14 font-semibold">Front of House</span>
      <span className="text-12 text-text-muted">{viewSummary(view)}</span>
      <ViewSettingFields label="Front of House" value={view} onChange={setView} />
    </Card>
  )
}
