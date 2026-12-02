import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Site Board", href: "/site-board" },
  { label: "About", href: "/about" },
  { label: "History", href: "/history" },
  { label: "Contact Us", href: "/contact" },
]

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", icon: FacebookLogoIcon },
  { label: "Instagram", href: "#", icon: InstagramLogoIcon },
  { label: "LinkedIn", href: "#", icon: LinkedinLogoIcon },
]

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}