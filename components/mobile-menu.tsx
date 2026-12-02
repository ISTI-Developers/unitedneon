"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { XIcon, FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

import { NAV_LINKS, SOCIAL_LINKS, isActive } from "@/lib/nav"
import { cn } from "cn"

type Props = { open: boolean; onClose: () => void }

export function MobileMenu({ open, onClose }: Props) {
    const pathname = usePathname()

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      className={`fixed inset-0 z-50 md:hidden ${open ? "visible" : "invisible"}`}
    >

    {/* SOCMED ICONS GRADIENT (mobile view) */}
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
            <linearGradient id="social-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--primary-100)" />
                <stop offset="50%" stopColor="white" />
                <stop offset="100%" stopColor="var(--primary-100)" />
            </linearGradient>
        </defs>
    </svg>
    
      <div
        onClick={onClose}
        className={cn("absolute inset-0 bg-secondary/60 backdrop-blur-md transition-opacity duration-300", {
          "opacity-100": open,
          "opacity-0": !open
        })}
      />

      <div
        className={cn("absolute inset-x-3 top-3 rounded-3xl border border-white/20 bg-secondary/10 p-6 shadow-2xl backdrop-blur-xl transition-all duration-300", {
          "translate-y-0 opacity-100": open,
          "-translate-y-4 opacity-0": !open
        })}
      > 
        <div className="flex items-start justify-between">
          <Image
            src="/UNAI White Logo.png"
            alt="United Neon"
            width={600}
            height={170}
            priority
            quality={90}
            className="h-8 w-auto md:h-10"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-10 place-items-center text-primary"
          >
            <XIcon size={20} weight="bold" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-col items-center gap-7 py-12">
          {NAV_LINKS.map((l) => {
            const active = isActive(pathname, l.href)

            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`text-xl font-medium transition-colors ${
                  active ? "text-primary-100" : "text-white hover:text-primary-100"
                }`}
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
      </div>
    </div>
  )
}