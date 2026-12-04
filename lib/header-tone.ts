export type Tone = "dark" | "light"

const LIGHT_PAGES = ["/products", "/history"]
const DARK_PAGES = ["/", "/site-board", "/about", "/contact"]

function matches(pages: string[], pathname: string) {
  return pages.some((p) =>
    p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(p + "/")
  )
}

export function getTone(pathname: string): Tone {
  if (matches(DARK_PAGES, pathname)) return "dark"
  if (matches(LIGHT_PAGES, pathname)) return "light"
  return "dark" // any page not listed
}

export const TONE_STYLES = {
    dark: {
    logo: "/UNAI White Logo.png",
    icon: "text-white",
    pill: "border-white/15 bg-white/10",
    link: "text-white hover:text-primary-100",
    active: "text-primary-100",
    bar: "bg-transparent",
    barScrolled: "bg-secondary/85 shadow-lg backdrop-blur-md",
  },
  
    light: {
    logo: "/UNAI Logo.png",
    icon: "text-secondary",
    pill: "border-white bg-white",
    link: "text-secondary hover:text-primary-100",
    active: "text-primary-100",
    bar: "bg-transparent",
    barScrolled: "bg-white/85 shadow-lg backdrop-blur-md",
  },
} as const