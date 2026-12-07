
"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  XIcon,
} from "@phosphor-icons/react"
import { AnimatePresence, motion, Variants } from "motion/react"

import { NAV_LINKS, SOCIAL_LINKS, isActive } from "@/lib/nav"
import { cn } from "cn"

type Props = { open: boolean; onClose: () => void }

const easeOut = [0.22, 1, 0.36, 1] as const
const easeIn = [0.4, 0, 1, 1] as const

const menuVariants = {
  hidden: {
    opacity: 0,
    y: -12,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: easeOut,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.98,
    transition: {
      duration: 0.3,
      ease: easeIn,
    },
  },
} satisfies Variants

const navVariants = {
  hidden: {
    paddingTop: 0,
    paddingBottom: 0,
  },
  visible: {
    paddingTop: 48,
    paddingBottom: 48,
    transition: {
      duration: 0.4,
      ease: easeOut,
      staggerChildren: 0.075,
    },
  },
  exit: {
    paddingTop: 0,
    paddingBottom: 0,
    transition: {
      duration: 0.25,
      ease: easeIn,
      staggerChildren: 0.035,
      staggerDirection: -1,
    },
  },
} satisfies Variants

const linkVariants = {
  hidden: {
    height: 0,
    opacity: 0,
    y: 12,
    filter: "blur(6px)",
  },
  visible: {
    height: "auto",
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      height: {
        duration: 0.2,
        ease: easeOut,
      },
      opacity: {
        duration: 0.3,
        ease: easeOut,
      },
      y: {
        duration: 0.2,
        ease: easeOut,
      },
      filter: {
        duration: 0.2,
      },
    },
  },
  exit: {
    height: 0,
    opacity: 0,
    y: -8,
    filter: "blur(4px)",
    transition: {
      duration: 0.2,
      ease: easeIn,
    },
  },
} satisfies Variants

const socialVariants = {
  hidden: {
    height: 0,
    opacity: 0,
  },
  visible: {
    height: "auto",
    opacity: 1,
    transition: {
      height: {
        duration: 0.2,
        ease: easeOut,
      },
      opacity: {
        duration: 0.2,
        delay: 0.2,
      },
      delay: Math.max(0, (NAV_LINKS.length - 1) * 0.075 + 0.3),
    },
  },
  exit: {
    height: 0,
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: easeIn,
    },
  },
} satisfies Variants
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
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-x-3 top-3 rounded-3xl border border-white/20 p-6 px-7 shadow-2xl overflow-hidden"
              style={{
                background: "rgba(255, 255, 255, 0.08)",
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

              <motion.nav
                variants={navVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                aria-label="Mobile"
                className="flex flex-col items-start"
              >
                {NAV_LINKS.map((l, index) => {
                  const active = isActive(pathname, l.href)

                  return (
                    <motion.div
                      key={l.href}
                      variants={linkVariants}
                      className="w-full overflow-hidden"
                      style={{
                        paddingBottom: index === NAV_LINKS.length - 1 ? 0 : 28,
                      }}
                    >
                      <Link
                        href={l.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block text-xl font-medium transition-colors",
                          active
                            ? "text-primary-100"
                            : "text-white hover:text-primary-100"
                        )}
                      >
                        {l.label}
                      </Link>
                    </motion.div>
                  )
                })}
              </motion.nav>

              <motion.div
                variants={socialVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="overflow-hidden"
              >
                <ul className="flex items-center justify-center gap-5 pt-4">
                  {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        aria-label={label}
                        target="_blank"
                        rel="noreferrer"
                        className="grid size-10 place-items-center rounded-full border border-primary/75 transition-colors hover:bg-primary/10"
                      >
                        <Icon
                          size={27}
                          weight="fill"
                          color="url(#social-gradient)"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
