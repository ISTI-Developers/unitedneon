"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { ListIcon } from "@phosphor-icons/react"
import { usePathname } from "next/navigation"

import { MobileMenu } from "@/components/mobile-menu"
import { TONE_STYLES, getTone } from "@/lib/header-tone"
import { NAV_LINKS, isActive } from "@/lib/nav"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  const pageTone = getTone(pathname)
  const tone = pageTone
  const s = TONE_STYLES[tone]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <LayoutGroup>
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-2 md:px-5 md:pt-3">
        <div
          className={cn(
            "mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full px-4 transition-[background-color,box-shadow] duration-300 md:h-16 md:px-6",
            scrolled ? s.barScrolled : s.bar
          )}
        >
          <Link href="/" aria-label="United Neon home" className="flex items-center">
            <AnimatePresence>
              {!open && (
                <motion.div
                  layoutId="unai-logo"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <Image
                    src={scrolled ? s.logoScrolled : s.logo}
                    alt="United Neon"
                    width={600}
                    height={170}
                    priority
                    className="h-8 w-auto md:h-10"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </Link>

          {/* NAVIGATION LINKS */}
          <nav
            aria-label="Primary"
            className={cn("hidden items-center gap-1 md:flex")}
          >
            {NAV_LINKS.map((l) => {
              const active = isActive(pathname, l.href)
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-opacity hover:opacity-70",
                    scrolled ? s.linkScrolled : s.link,
                    active && "font-semibold underline decoration-2 underline-offset-8 hover:opacity-100"
                  )}
                >
                  {l.label}
                </Link>
              )
            })}
          </nav>

          {/* HAMBURGER (mobile view) */}
          <AnimatePresence>
            {!open && (
              <motion.button
                layoutId="nav-btn"
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                className={cn("grid size-10 place-items-center md:hidden", scrolled ? s.iconScrolled : s.icon)}
              >
                <ListIcon size={24} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </LayoutGroup>
  )
}