import { POPULAR_LOCATIONS, SITES } from "@/lib/sites"

// the search the person made (saved in storage, see hooks/use-persistent-state) ----
export type Months = 3 | 6 | 12
export const DURATIONS: Months[] = [3, 6, 12]

// dates are saved as timestamps (ms) so they can go in storage as plain JSON.
export type SearchState = {
  where: string
  start: number | null
  end: number | null
  months: Months | null                                       // set when a duration chip (3 / 6 / 12 months) is picked
}

export const EMPTY_SEARCH: SearchState = { where: "", start: null, end: null, months: null }

// which page the site board is on + the search + the site that is open
export type BoardState = SearchState & {
  stage: "home" | "board"
  selectedId: string | null
}

export const INITIAL_BOARD: BoardState = { ...EMPTY_SEARCH, stage: "home", selectedId: null }

// dates
export function startOfToday() {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
}

export function addMonths(ts: number, n: number) {
  const d = new Date(ts)
  d.setMonth(d.getMonth() + n)
  return d.getTime()
}

export const dateLabel = (ts: number | null) => {
  if (ts == null) return "MM / DD"
  const d = new Date(ts)
  return `${String(d.getMonth() + 1).padStart(2, "0")} / ${String(d.getDate()).padStart(2, "0")}`
}

// "03 / 01 – 06 / 01" | "6 months from 03 / 01" | "Any dates"
export function rangeLabel(s: Pick<SearchState, "start" | "end" | "months">) {
  if (s.start == null) return "Any dates"
  if (s.months) return `${s.months} months from ${dateLabel(s.start)}`
  return s.end == null ? `From ${dateLabel(s.start)}` : `${dateLabel(s.start)} – ${dateLabel(s.end)}`
}

// filtering + suggestions
export function filterSites(where: string) {
  const q = where.trim().toLowerCase()
  return SITES.filter((s) => !q || s.city.toLowerCase().includes(q) || s.name.toLowerCase().includes(q))
}

// empty query = the popular locations
export function suggestionsFor(query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return POPULAR_LOCATIONS.map((p) => p.city)
  const all = [...new Set([...SITES.map((s) => s.city), ...SITES.map((s) => s.name)])]
  return all.filter((x) => x.toLowerCase().includes(q) && x.toLowerCase() !== q).slice(0, 5)
}
