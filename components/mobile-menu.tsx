
"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  XIcon,
} from "@phosphor-icons/react"
import { AnimatePresence, motion } from "motion/react"

import { NAV_LINKS, SOCIAL_LINKS, isActive } from "@/lib/nav"
import { cn } from "cn"

type Props = { open: boolean; onClose: () => void }

export function MobileMenu({ open, onClose }: Props) {
  const pathname = usePathname()

  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="social-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--primary-100)" />
            <stop offset="50%" stopColor="white" />
            <stop offset="100%" stopColor="var(--primary-100)" />
          </linearGradient>
        </defs>
      </svg>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              onClick={onClose}
              className="absolute inset-0 bg-secondary/40"
              initial={{
                opacity: 0,
                backdropFilter: "blur(0px)",
              }}
              animate={{
                opacity: 1,
                backdropFilter: "blur(14px)",
              }}
              exit={{
                opacity: 0,
                backdropFilter: "blur(0px)",
              }}
              transition={{
                duration: 0.65,
                ease: [0.4, 0, 0.2, 1],
              }}
            />

            {/* Menu panel */}
            <motion.div
              className="absolute inset-x-3 top-3 rounded-3xl border border-white/20 p-6 shadow-2xl"
              style={{
                background: "rgba(255, 255, 255, 0.08)",
              }}
              initial={{
                opacity: 0,
                y: -20,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -12,
                scale: 0.98,
              }}
              transition={{
                duration: 0.45,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
                <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/50 to-transparent" />

                <div className="absolute -top-20 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
              </div>
              <div className="flex items-start justify-between">
                <motion.div layoutId="unai-logo">
                  <Image
                    src="/UNAI White Logo.png"
                    alt="United Neon"
                    width={600}
                    height={170}
                    className="h-10 w-auto"
                  />
                </motion.div>

                <AnimatePresence>
                  {open &&
                    <motion.button
                      layoutId="nav-btn"
                      type="button"
                      onClick={onClose}
                      aria-label="Close menu"
                      className="grid size-10 place-items-center text-primary"
                    >
                      <XIcon size={20} weight="bold" />
                    </motion.button>
                  }
                </AnimatePresence>
              </div>

              <nav
                aria-label="Mobile"
                className="flex flex-col items-center gap-7 py-12"
              >
                {NAV_LINKS.map((l) => {
                  const active = isActive(pathname, l.href)

                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "text-xl font-medium transition-colors",
                        active
                          ? "text-primary-100"
                          : "text-white hover:text-primary-100"
                      )}
                    >
                      {l.label}
                    </Link>
                  )
                })}
              </nav>

              <ul className="flex items-center justify-center gap-5">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noreferrer"
                      className="grid size-10 place-items-center rounded-full border border-primary/75 transition-colors hover:bg-primary/10"
                    >
                      <Icon size={27} weight="fill" color="url(#social-gradient)" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
