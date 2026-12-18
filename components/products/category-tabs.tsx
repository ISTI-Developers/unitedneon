"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const CATEGORIES = ["Billboards", "LED", "Special Executions"] as const
export type Category = (typeof CATEGORIES)[number]

type Props = {
  categories?: readonly string[] // pass a different list for another page
  className?: string
  tabClassName?: string // extra classes for the NOT active pills (e.g. "bg-white")
  defaultValue?: string
  // later: the page (a client component) can listen here to swap the map markers
  onChange?: (category: string) => void
}

// Pills (Billboards / LED / Special Executions by default)
export function CategoryTabs({
  categories = CATEGORIES,
  className,
  tabClassName,
  defaultValue = categories[0],
  onChange,
}: Props) {
  const [active, setActive] = useState<string>(defaultValue)

  return (
    <div
      role="tablist"
      aria-label="Category"
      className={cn(
        "flex gap-2 overflow-x-auto py-0.5 [scrollbar-width:none] max-md:gap-1.5 md:flex-wrap md:overflow-visible [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      {categories.map((c) => (
        <Button
          key={c}
          role="tab"
          aria-selected={active === c}
          variant={active === c ? "pill-solid" : "pill-outline"}
          size="pill-sm"
          className={cn(
            "shrink-0 whitespace-nowrap max-md:px-3 max-md:text-[0.75rem] max-md:tracking-normal",
            active === c ? undefined : tabClassName
          )}
          onClick={(e) => {
            setActive(c)
            onChange?.(c)
            e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" })
          }}
        >
          {c}
        </Button>
      ))}
    </div>
  )
}