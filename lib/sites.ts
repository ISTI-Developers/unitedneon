// Placeholder data. Later this can come from an API / CMS; the shape stays the same.
export const SITE_CATEGORIES = [
  "All",
  "Billboard",
  "LED",
  "Special Executions",
  "Highway",
  "Airport",
] as const
export type SiteCategory = (typeof SITE_CATEGORIES)[number]

export type SiteSize = "small" | "medium" | "large"

// "" = no size filter. Swap for your real sizes (e.g. "10 x 20 ft") if you have them.
export const SITE_SIZES: { value: "" | SiteSize; label: string }[] = [
  { value: "", label: "Any size" },
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
]

const SIZE_LABEL: Record<SiteSize, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
}

export type Site = {
  id: string
  name: string
  category: Exclude<SiteCategory, "All">
  city: string // what the "Where" field searches
  size: SiteSize // what the "Size" field filters
  place: string // "[CITY/REGION] • [SIZE]" – built below, shown on the cards
  status: "available" | "limited"
  note: string // "Available from [MM/DD]" or "Limited: [0] slots left"
  rate: string
  img?: string // "/site-1.jpg" once you have the photos
}

const AVAILABLE = "Available from [MM/DD]"
const LIMITED = "Limited: [0] slots left"

// `place` is derived, so you only edit city + size
type Seed = Omit<Site, "place">

// The cities and sizes here are sample values so you can test the filters. Replace them.
const SEEDS: Seed[] = [
  { id: "s1", name: "Site name", category: "Billboard", city: "Manila", size: "large", status: "available", note: AVAILABLE, rate: "[Rate]" },
  { id: "s2", name: "Site name", category: "Billboard", city: "Cebu", size: "medium", status: "limited", note: LIMITED, rate: "[Rate]" },
  { id: "s3", name: "Site name", category: "LED", city: "Manila", size: "small", status: "available", note: AVAILABLE, rate: "[Rate]" },
  { id: "s4", name: "Site name", category: "Special Executions", city: "Davao", size: "medium", status: "available", note: AVAILABLE, rate: "[Rate]" },
  { id: "s5", name: "Site name", category: "Highway", city: "Cebu", size: "large", status: "limited", note: LIMITED, rate: "[Rate]" },
  { id: "s6", name: "Site name", category: "Airport", city: "Manila", size: "medium", status: "available", note: AVAILABLE, rate: "[Rate]" },
]

export const SITES: Site[] = SEEDS.map((s) => ({
  ...s,
  place: `${s.city} • ${SIZE_LABEL[s.size]}`,
}))