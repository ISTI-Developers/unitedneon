export type Tone = "dark" | "light"

const LIGHT_PAGES = ["/about", "/history"]

export function getTone(pathname: string): Tone {
  return LIGHT_PAGES.some((p) => pathname === p || pathname.startsWith(p + "/"))
    ? "light"
    : "dark"
}

export const TONE_STYLES = {
  dark: {
    logo: "/UNAI White Logo.png",
    icon: "text-white",
    pill: "border-white/15 bg-white/10",
    link: "text-white hover:text-primary-100",
    active: "text-primary-100",
  },
  light: {
    logo: "/UNAI Logo.png",
    icon: "text-secondary",
    pill: "border-secondary/15 bg-secondary/5",
    link: "text-secondary hover:text-primary",
    active: "text-primary",
  },
} as const