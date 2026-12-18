// placeholder data
export const SITE_CATEGORIES = [
  "Billboard",
  // "LED",
  // "Special Executions",
  // "Highway",
  // "Airport",
] as const
export type SiteCategory = (typeof SITE_CATEGORIES)[number]

export type SiteSize = "small" | "medium" | "large"

// "" = no size filter (the size filter is parked for now; SearchBar still uses it)
export const SITE_SIZES: { value: "" | SiteSize; label: string }[] = [
  { value: "", label: "Any size" },
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
]

export const SIZE_LABEL: Record<SiteSize, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
}

// tabs under "Nearby sites" on the first page
export const NEARBY_TABS = ["Near Schools", "Shopping / Retail", "Food & Dining", "Transport"] as const
export type Nearby = (typeof NEARBY_TABS)[number]

// "Popular locations" cards on the first page (add ex. img: "/popular-manila.jpg")
export const POPULAR_LOCATIONS: { id: string; city: string; img?: string }[] = [
  { id: "p1", city: "Manila" },
  { id: "p2", city: "Cebu" },
  { id: "p3", city: "Davao" },
  { id: "p4", city: "Batangas" },
]

export type Site = {
  id: string
  name: string
  category: SiteCategory
  city: string                                                                      // what the "Where" field searches
  size: SiteSize                                                                    // what the "Size" field filters
  place: string                                                                     // "[CITY/REGION] • [SIZE]" – built below, shown on the cards
  status: "available" | "limited"
  note: string                                                                      // "Available from [MM/DD]" or "Limited: [0] slots left"
  rate: string
  near: Nearby                                                                      // which "Nearby sites" tab it shows under
  pin: { x: number; y: number }                                                     // placeholder map marker, in % of the map
  img?: string                                                                      // "/site-1.jpg" once photo is available
}

const AVAILABLE = "Available from [MM/DD]"
const LIMITED = "Limited: [0] slots left"

// 'place' is derived, so you only edit city + size
type Seed = Omit<Site, "place">

// cities and sizes here are sample values so you can test the filters
const SEEDS: Seed[] = [
  { id: "s1", name: "Site name", category: "Billboard", city: "Manila", size: "large", status: "available", note: AVAILABLE, rate: "[Rate]", near: "Near Schools", pin: { x: 30, y: 35 } },
  { id: "s2", name: "Site name", category: "Billboard", city: "Cebu", size: "medium", status: "limited", note: LIMITED, rate: "[Rate]", near: "Shopping / Retail", pin: { x: 55, y: 28 } },
  { id: "s3", name: "Site name", category: "Billboard", city: "Manila", size: "small", status: "available", note: AVAILABLE, rate: "[Rate]", near: "Food & Dining", pin: { x: 62, y: 58 } },
  { id: "s4", name: "Site name", category: "Billboard", city: "Davao", size: "medium", status: "available", note: AVAILABLE, rate: "[Rate]", near: "Transport", pin: { x: 40, y: 66 } },
  { id: "s5", name: "Site name", category: "Billboard", city: "Cebu", size: "large", status: "limited", note: LIMITED, rate: "[Rate]", near: "Near Schools", pin: { x: 72, y: 40 } },
  { id: "s6", name: "Site name", category: "Billboard", city: "Manila", size: "medium", status: "available", note: AVAILABLE, rate: "[Rate]", near: "Transport", pin: { x: 22, y: 62 } },
  { id: "s7", name: "Site name", category: "Billboard", city: "Batangas", size: "large", status: "available", note: AVAILABLE, rate: "[Rate]", near: "Shopping / Retail", pin: { x: 48, y: 48 } },
  { id: "s8", name: "Site name", category: "Billboard", city: "Manila", size: "small", status: "limited", note: LIMITED, rate: "[Rate]", near: "Near Schools", pin: { x: 66, y: 72 } },
  { id: "s9", name: "Site name", category: "Billboard", city: "Davao", size: "large", status: "available", note: AVAILABLE, rate: "[Rate]", near: "Near Schools", pin: { x: 35, y: 78 } },
  { id: "s10", name: "Site name", category: "Billboard", city: "Cebu", size: "small", status: "available", note: AVAILABLE, rate: "[Rate]", near: "Near Schools", pin: { x: 80, y: 55 } },
  { id: "s11", name: "Site name", category: "Billboard", city: "Manila", size: "medium", status: "available", note: AVAILABLE, rate: "[Rate]", near: "Near Schools", pin: { x: 18, y: 45 } },
  { id: "s12", name: "Site name", category: "Billboard", city: "Batangas", size: "large", status: "limited", note: LIMITED, rate: "[Rate]", near: "Near Schools", pin: { x: 58, y: 82 } },
]

export const SITES: Site[] = SEEDS.map((s) => ({
  ...s,
  place: `${s.city} • ${SIZE_LABEL[s.size]}`,
}))
