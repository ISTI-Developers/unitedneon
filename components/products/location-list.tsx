"use client"

import Image from "next/image"

import { useState } from "react"
import { ArrowRightIcon, ArrowUpRightIcon, CaretDownIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// pct = bar fill percentage
const LOCATIONS = [
  { 
    id: "01", name: "Location name", count: "000", pct: 100, 
    img: "/PROD1.jpg",
    thumb: "object-[50%_50%] scale-155 origin-[60%_25%] md:scale-130 md:origin-[70%_10%]",
    big: "object-[50%_40%] scale-170 origin-[60%_20%]", 
  },

  { id: "02", name: "Location name", count: "000", pct: 85, 
    img: "/PROD2.jpg",
    thumb: "object-[50%_60%] scale-230 origin-[57%_25%] md:scale-200 md:origin-[60%_20%]",
    big: "object-[50%_60%] scale-195 origin-[60%_20%]", 
  },

  { id: "03", name: "Location name", count: "000", pct: 70, 
    img: "/PROD3.jpg",
    thumb: "object-[50%_50%] scale-145 origin-[70%_25%] md:scale-130 md:origin-[70%_10%]",
    big: "object-[50%_40%] scale-115 origin-[50%_20%]", 
  },

  { id: "04", name: "Location name", count: "000", pct: 55, 
    img: "/PROD4.jpg",
    thumb: "object-[50%_30%] scale-190 origin-[60%_20%] md:scale-195 md:origin-[60%_20%]",
    big: "object-[50%_30%] scale-190 origin-[60%_20%]", 
  },

  { id: "05", name: "Location name", count: "000", pct: 45, 
    img: "/PROD5.jpg",
    thumb: "object-[50%_50%] scale-180 origin-[50%_30%] md:scale-190 md:origin-[60%_30%]",
    big: "object-[50%_50%] scale-150 origin-[50%_20%]", 
  },
]

function Bar({ pct, className }: { pct: number; className?: string }) {
  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full bg-white", className)}>
      <div className="h-full rounded-full bg-primary-100" style={{ width: `${pct}%` }} />
    </div>
  )
}

// web: every row is the same | mobile: tap the arrow to open (accordion)
export function LocationList() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <ol className="mt-6 border-b border-primary-100/50 md:mt-14">
      {LOCATIONS.map((l) => {
        const isOpen = open === l.id
        return (
          <li key={l.id} className="border-t border-primary-100/50">
            <div className="flex items-center gap-4 py-4 md:gap-8 md:py-6">
              <span className="w-7 shrink-0 text-xl font-extrabold text-primary-100 md:w-14 md:text-3xl">
                {l.id}
              </span>

              {/* thumbnail */}
              <div
                className={cn(
                  "relative aspect-[3/2] w-24 shrink-0 overflow-hidden rounded-lg bg-white/10 md:block md:w-52",
                  isOpen && "hidden"
                )}
              >
                <Image
                  src={l.img}
                  alt={l.name}
                  fill sizes="(min-width: 768px) 208px, 96px" 
                  unoptimized
                  className={cn("object-cover", l.thumb)}
                />
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "truncate font-bold uppercase md:text-3xl md:font-extrabold",
                    isOpen ? "text-sm" : "text-xs"
                  )}
                >
                  {l.name}
                </p>
                {/* mobile: count sits under the name */}
                <p className="mt-0.5 text-[0.65rem] md:hidden">
                  <span className="font-bold">[{l.count}]</span> Billboards
                </p>
                <Bar pct={l.pct} className="mt-2 md:mt-3" />
              </div>

              {/* web: count on the right */}
              <p className="hidden shrink-0 text-right md:block">
                <span className="block text-2xl font-extrabold">[{l.count}]</span>
                <span className="text-xs">Billboards</span>
              </p>

              {/* mobile: opens the row | web: arrow (hook up to a link later) */}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={isOpen ? `Close ${l.name}` : `Open ${l.name}`}
                onClick={() => setOpen(isOpen ? null : l.id)}
                className="grid size-7 shrink-0 place-items-center rounded-full border border-primary-100 text-primary-100 transition-colors hover:bg-primary-100 hover:text-secondary md:size-9"
              >
                <CaretDownIcon
                  size={14}
                  weight="bold"
                  className={cn("transition-transform md:hidden", isOpen && "rotate-180")}
                />
                <ArrowRightIcon size={16} weight="bold" className="hidden md:block" />
              </button>
            </div>

            {/* mobile only: the opened row */}
            {isOpen && (
              <div className="pb-5 md:hidden">
                {/* big photo */}
                <div className="relative aspect-video overflow-hidden rounded-xl bg-white/10">
                  <Image
                    src={l.img}
                    alt={l.name}
                    fill sizes="100vw" 
                    unoptimized 
                    className={cn("object-cover", l.big)}
                  />
                </div>
                
                <div className="mt-3 flex items-end justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-xl font-extrabold">
                      [{l.count}] <span className="text-xs font-medium">Billboards</span>
                    </p>
                    <Bar pct={l.pct} className="mt-2" />
                  </div>
                  
                  <Button variant="pill-outline-light" size="pill-sm" className="shrink-0 gap-1">
                    View more
                    <ArrowUpRightIcon size={12} weight="bold" />
                  </Button>
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
