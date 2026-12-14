import { cn } from "@/lib/utils"
import type { CarKind } from "@/lib/history"

const BODY: Record<CarKind, string> = {
  vintage: "#f4f4f4",
  classic: "#d9c58e",
  taxi: "#f7c600",
}

// placeholder car, swap for SVG / PNG later | `data-car` is the hook for the GSAP "drive" animation
export function Car({ kind, className }: { kind: CarKind; className?: string }) {
  return (
    <svg
      data-car
      viewBox="0 0 120 50"
      aria-hidden="true"
      className={cn("h-14 w-[8.4rem] -scale-x-100 md:h-24 md:w-[14.4rem]", className)}
    >
      <path
        d="M6 36 Q6 28 16 26 L34 23 L44 9 Q46 6 50 6 H82 Q86 6 89 10 L98 23 L110 27 Q116 29 116 36 V40 H6 Z"
        fill={BODY[kind]}
        stroke="#00000033"
        strokeWidth="1"
      />
      <path d="M48 11 H62 V23 H40 Z M66 11 H82 L92 23 H66 Z" fill="#cfe9f5" />
      {kind === "taxi" && <rect x="58" y="1" width="14" height="5" rx="1" fill="#111" />}
      <circle cx="32" cy="40" r="8" fill="#111" />
      <circle cx="32" cy="40" r="3.5" fill="#bbb" />
      <circle cx="92" cy="40" r="8" fill="#111" />
      <circle cx="92" cy="40" r="3.5" fill="#bbb" />
    </svg>
  )
}
