"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const CATEGORIES = ["Billboards", "LED", "Special Executions"] as const
export type Category = (typeof CATEGORIES)[number]

type Props = {
  className?: string
  defaultValue?: Category
  // later: the page (a client component) can listen here to swap the map markers
  onChange?: (category: Category) => void
}

// 3 pills (Billboards / LED / Special Executions)
export function CategoryTabs({ className, defaultValue = "Billboards", onChange }: Props) {
  const [active, setActive] = useState<Category>(defaultValue)

  return (
    <div role="tablist" aria-label="Category" className={cn("flex flex-wrap gap-2", className)}>
      {CATEGORIES.map((c) => (
        <Button
          key={c}
          role="tab"
          aria-selected={active === c}
          variant={active === c ? "pill-solid" : "pill-outline"}
          size="pill-sm"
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
