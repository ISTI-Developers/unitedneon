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
    <div role="tablist" aria-label="Category" className={cn("flex flex-wrap gap-2", className)}>
      {categories.map((c) => (
        <Button
          key={c}
          role="tab"
          aria-selected={active === c}
          variant={active === c ? "pill-solid" : "pill-outline"}
          size="pill-sm"
          className={active === c ? undefined : tabClassName}
          onClick={() => {
            setActive(c)
            onChange?.(c)
          }}
        >
          {c}
        </Button>
      ))}
    </div>
  )
}