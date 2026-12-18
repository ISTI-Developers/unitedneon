export type Tone = "dark" | "light" | "split" | "solid"

const DARK_PAGES = ["/"]                                                        
const LIGHT_PAGES = ["/site-board", "/about", "/products"]                      
const SPLIT_PAGES = ["/contact"]                                                
const SOLID_PAGES = ["/products"]                 

function matches(pages: string[], pathname: string) {
  return pages.some((p) =>
    p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(p + "/")
  )
}

export function getTone(pathname: string): Tone {
  if (matches(DARK_PAGES, pathname)) return "dark"
  if (matches(LIGHT_PAGES, pathname)) return "light"
  if (matches(SPLIT_PAGES, pathname)) return "split"
  if (matches(SOLID_PAGES, pathname)) return "solid"
  return "dark"
}

// shared by every page, so the header looks the same once the page is scrolled
const WHITE_LOGO = "/UNAI White Logo.png"
const BAR = "bg-secondary/85 shadow-lg backdrop-blur-md"

// only the logo and the link colour change with the page, hover and the active page are the same everywhere
export const TONE_STYLES = {
  dark: {
    logo: WHITE_LOGO,
    logoScrolled: WHITE_LOGO,
    icon: "text-white",
    iconScrolled: "text-white",
    link: "text-white",
    linkScrolled: "text-white",
    bar: "bg-transparent",
    barScrolled: BAR,
  },

  light: {
    logo: "/UNAI Logo.png",
    logoScrolled: WHITE_LOGO,
    icon: "text-secondary",
    iconScrolled: "text-white",
    link: "text-secondary",
    linkScrolled: "text-white",
    bar: "bg-transparent",
    barScrolled: BAR,
  },

  solid: {
    logo: WHITE_LOGO,
    logoScrolled: WHITE_LOGO,
    icon: "text-white",
    iconScrolled: "text-white",
    link: "text-white",
    linkScrolled: "text-white",
    bar: BAR,
    barScrolled: BAR,
  },

  split: {
    logo: WHITE_LOGO,
    logoScrolled: WHITE_LOGO,
    icon: "text-white",
    iconScrolled: "text-white",
    link: "text-white md:text-secondary",
    linkScrolled: "text-white",
    bar: "bg-transparent",
    barScrolled: BAR,
  },
} as const