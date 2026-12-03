"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { ListIcon } from "@phosphor-icons/react"
import { usePathname } from "next/navigation"

import { MobileMenu } from "@/components/mobile-menu"
import { NAV_LINKS, isActive } from "@/lib/nav"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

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
    <>
      <LayoutGroup>

        <header className="absolute inset-x-0 top-0 z-40 pt-2 md:pt-3">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
            <Link href="/" aria-label="United Neon home" className="flex items-center">
              <AnimatePresence>
                {!open && (
                  <motion.div
                    layoutId="unai-logo"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                  >
                    <Image
                      src="/UNAI White Logo.png"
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
              className="hidden items-center gap-1 rounded-full md:flex"
            >
              {NAV_LINKS.map((l) => {
                const active = isActive(pathname, l.href)
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={cn("px-4 py-2 text-sm font-medium transition-colors", {
                      "text-primary-100": active,
                      "text-white hover:text-primary-100": !active
                    })}
                  >
                    {l.label}
                  </Link>
                )
              })}
            </nav>

            {/* HAMBURGER (mobile view) */}
            <AnimatePresence>
              {!open &&
                <motion.button
                  layoutId="nav-btn"
                  type="button"
                  onClick={() => setOpen(true)}
                  aria-label="Open menu"
                  aria-expanded={open}
                  aria-controls="mobile-menu"
                  className="grid size-10 place-items-center text-white md:hidden"
                >
                  <ListIcon size={24} />
                </motion.button>
              }
            </AnimatePresence>
          </div>
        </header>

        <MobileMenu open={open} onClose={() => setOpen(false)} />
      </LayoutGroup>
    </>
  )
}