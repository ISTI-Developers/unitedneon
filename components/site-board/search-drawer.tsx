"use client"

import { useState } from "react"
import { CalendarBlankIcon, MagnifyingGlassIcon, MapPinIcon } from "@phosphor-icons/react"

import { Calendar } from "@/components/site-board/calendar"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer"
import {
  DURATIONS,
  addMonths,
  dateLabel,
  startOfToday,
  suggestionsFor,
  type Months,
  type SearchState,
} from "@/lib/site-search"
import { cn } from "@/lib/utils"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  value: SearchState                                                    // the last search, so the form opens as it was left
  onSearch: (next: SearchState) => void
}

const asDate = (ts: number | null) => (ts == null ? null : new Date(ts))

// form: normal search (+ AI button once you type), suggestions, dates / duration, search
function SearchForm({ value, onSubmit }: { value: SearchState; onSubmit: (s: SearchState) => void }) {
  const [query, setQuery] = useState(value.where)
  const [start, setStart] = useState(value.start)
  const [end, setEnd] = useState(value.end)
  const [months, setMonths] = useState<Months | null>(value.months)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [aiNote, setAiNote] = useState(false)

  const suggestions = suggestionsFor(query)

  // calendar: 1st tap = start, 2nd = end (or a new start if earlier)
  function pick(d: Date) {
    const t = d.getTime()
    if (months) {
      setStart(t)
      setEnd(addMonths(t, months))
    } else if (start === null || end !== null) {
      setStart(t)
      setEnd(null)
    } else if (t < start) {
      setStart(t)
    } else {
      setEnd(t)
    }
  }

  // duration chips: tap again to turn off
  function chooseMonths(m: Months) {
    if (months === m) {
      setMonths(null)
      return
    }
    const s = start ?? startOfToday()
    setMonths(m)
    setStart(s)
    setEnd(addMonths(s, m))
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit({ where: query.trim(), start, end, months })
      }}
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 pb-4 pt-3">
        {/* normal search. The AI button shows up once there is text */}
        <div>
          <label className="flex items-center gap-2 rounded-full border border-secondary/30 py-1 pl-4 pr-1.5 focus-within:border-secondary">
            <MagnifyingGlassIcon size={16} className="shrink-0 text-secondary/50" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setAiNote(false)
              }}
              placeholder="City, region or site name"
              autoComplete="off"
              enterKeyHint="search"
              aria-label="Search sites"
              className="h-10 min-w-0 flex-1 bg-transparent text-base outline-none"
            />
            {query.trim() && (
              <button
                type="button"
                // TODO: for AI mode, for now it only shows a note
                onClick={() => setAiNote(true)}
                aria-label="Search with AI"
                className="grid h-8 shrink-0 place-items-center rounded-full border border-primary px-3 text-[0.7rem] font-extrabold uppercase text-primary transition-colors hover:bg-primary hover:text-white"
              >
                AI
              </button>
            )}
          </label>
          {aiNote && (
            <p role="status" className="mt-2 px-4 text-xs font-semibold text-primary">
              AI search is coming soon.
            </p>
          )}
        </div>

        {/* suggestions */}
        <div className="min-h-36 rounded-xl border border-secondary/20 p-2">
          <p className="px-2 pb-1 pt-1 text-[0.6rem] font-bold uppercase text-secondary/60">
            {query.trim() ? "Suggestions" : "Popular locations"}
          </p>
          <ul>
            {suggestions.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => setQuery(s)}
                  className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-secondary/5"
                >
                  <MapPinIcon size={16} weight="fill" className="shrink-0 text-primary" />
                  {s}
                </button>
              </li>
            ))}
          </ul>
          {suggestions.length === 0 && (
            <p className="px-2 py-2 text-sm text-secondary/60">No suggestions. You can still press Search.</p>
          )}
        </div>

        {/* dates: pick on the calendar, or tap a duration */}
        <div>
          <button
            type="button"
            onClick={() => setCalendarOpen((v) => !v)}
            aria-expanded={calendarOpen}
            className="grid w-full grid-cols-2 divide-x divide-secondary/30 rounded-full border border-secondary/40 py-2 text-left"
          >
            <span className="px-5">
              <span className="block text-[0.6rem] font-bold uppercase">Start</span>
              <span className="block text-xs font-semibold text-primary">{dateLabel(start)}</span>
            </span>
            <span className="flex items-center justify-between px-5">
              <span>
                <span className="block text-[0.6rem] font-bold uppercase">End</span>
                <span className="block text-xs font-semibold text-primary">{dateLabel(end)}</span>
              </span>
              <CalendarBlankIcon size={18} className="text-secondary/50" />
            </span>
          </button>

          <div className="mt-3">
            <p className="text-[0.6rem] font-bold uppercase text-secondary/60">Or stay for</p>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {DURATIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={months === m}
                  onClick={() => chooseMonths(m)}
                  className={cn(
                    "rounded-full border px-2 py-2 text-center text-[0.7rem] font-semibold uppercase whitespace-nowrap transition-colors",
                    months === m ? "border-secondary bg-secondary text-white" : "border-secondary/30 hover:bg-secondary/5"
                  )}
                >
                  {m} months
                </button>
              ))}
            </div>
          </div>

          {calendarOpen && (
            <div className="mt-4 rounded-xl border border-secondary/20 p-3">
              <Calendar start={asDate(start)} end={asDate(end)} onPick={pick} />
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-secondary/15 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
        <Button type="submit" variant="pill-solid" size="pill-lg" className="w-full">
          Search
        </Button>
      </div>
    </form>
  )
}

// "Find a site" drawer (page 2): opens from the first page and from the search pill on the board
export function SearchDrawer({ open, onOpenChange, value, onSearch }: Props) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[90dvh] bg-white text-secondary md:mx-auto md:max-w-xl">
        <DrawerTitle className="px-5 pt-4 text-lg font-extrabold uppercase text-secondary">Find a site</DrawerTitle>
        <DrawerDescription className="sr-only">Search by place, pick your dates, then press Search</DrawerDescription>
        <SearchForm
          value={value}
          onSubmit={(next) => {
            onSearch(next)
            onOpenChange(false)
          }}
        />
      </DrawerContent>
    </Drawer>
  )
}
