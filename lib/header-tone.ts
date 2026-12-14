export type Tone = "dark" | "light" | "split" | "splitAlt"

const LIGHT_PAGES = ["/site-board", "/about"]
const DARK_PAGES = ["/", "/history"]
const SPLIT_PAGES = ["/contact"]  
const SPLIT_ALT_PAGES = ["/products"]  

function matches(pages: string[], pathname: string) {
  return pages.some((p) =>
    p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(p + "/")
  )
}

export function getTone(pathname: string): Tone {
  if (matches(DARK_PAGES, pathname)) return "dark"
  if (matches(LIGHT_PAGES, pathname)) return "light"
  if (matches(SPLIT_PAGES, pathname)) return "split"
  if (matches(SPLIT_ALT_PAGES, pathname)) return "splitAlt"
  return "dark" // any page not listed
}

export const TONE_STYLES = {
    dark: {
    logo: "/UNAI White Logo.png",
    icon: "text-white",
    pill: "border-white/15 bg-white/10",
    link: "text-white hover:text-primary-100",
    linkScrolled: "text-white hover:text-primary-100",
    active: "text-primary-100",
    activeScrolled: "text-primary-100",
    bar: "bg-transparent",
    barScrolled: "bg-secondary/85 shadow-lg backdrop-blur-md",
  },
  
    light: {
    logo: "/UNAI Logo.png",
    icon: "text-secondary",
    pill: "border-white bg-white",
    link: "text-secondary hover:text-primary-100",
    linkScrolled: "text-secondary hover:text-primary-100",
    active: "text-primary-100",
    activeScrolled: "text-primary-100",
    bar: "bg-transparent",
    barScrolled: "bg-white/85 shadow-lg backdrop-blur-md",
  },

  split: {
    logo: "/UNAI White Logo.png",
    icon: "text-white",
    pill: "border-white/15 bg-white/10",
    link: "text-primary-100 hover:text-secondary",
    linkScrolled: "text-primary-100 hover:text-white",
    active: "text-secondary",
    activeScrolled: "text-primary-100",
    bar: "bg-transparent",
    barScrolled: "bg-secondary/85 shadow-lg backdrop-blur-md",
  },

  splitAlt: {
    logo: "/UNAI Logo.png",                       
    icon: "text-secondary",                       
    pill: "border-white bg-white",
    link: "text-secondary hover:text-white",    
    linkScrolled: "text-secondary hover:text-primary-100",
    active: "text-white",
    activeScrolled: "text-primary-100", 
    bar: "bg-transparent",
    barScrolled: "bg-white/85 shadow-lg backdrop-blur-md",
  },
} as const