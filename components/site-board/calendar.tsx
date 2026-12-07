"use client"

import { useState } from "react"
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]

type Props = {
  start: Date | null
  end: Date | null
  onPick: (day: Date) => void
}

const sameDay = (a: Date | null, b: Date) =>
  !!a && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

// Monday-first month grid: leading nulls pad the first week
function monthGrid(year: number, month: number) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7
  const total = new Date(year, month + 1, 0).getDate()
  return [
    ...Array<null>(offset).fill(null),
    ...Array.from({ length: total }, (_, i) => new Date(year, month, i + 1)),
  ]
}

export function Calendar({ start, end, onPick }: Props) {
  const [view, setView] = useState(() => {
    const d = new Date()
    return { year: d.getFullYear(), month: d.getMonth() }
  })
  const cells = monthGrid(view.year, view.month)
  const label = new Date(view.year, view.month, 1).toLocaleString("en", { month: "long", year: "numeric" })

  const move = (delta: number) =>
    setView((v) => {
      const d = new Date(v.year, v.month + delta, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })

  return (
    <div>
      <div className="flex items-center justify-between text-xs font-semibold">
        <button type="button" aria-label="Previous month" onClick={() => move(-1)} className="grid size-6 place-items-center rounded-full hover:bg-secondary/10">
          <CaretLeftIcon size={12} weight="bold" />
        </button>
        {label}
        <button type="button" aria-label="Next month" onClick={() => move(1)} className="grid size-6 place-items-center rounded-full hover:bg-secondary/10">
          <CaretRightIcon size={12} weight="bold" />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-y-1 text-center text-[0.65rem]">
        {WEEKDAYS.map((w, i) => (
          <span key={w} className={cn("pb-1 text-secondary/50", i >= 5 && "text-primary")}>
            {w}
          </span>
        ))}

        {cells.map((d, i) => {
          if (!d) return <span key={`pad-${i}`} />
          const isEdge = sameDay(start, d) || sameDay(end, d)
          const inRange = !!start && !!end && d > start && d < end
          const weekend = d.getDay() === 0 || d.getDay() === 6
          return (
            <button
              key={d.toISOString()}
              type="button"
              onClick={() => onPick(d)}
              aria-pressed={isEdge}
              className={cn(
                "mx-auto grid size-7 place-items-center rounded-full transition-colors hover:bg-secondary/10",
                weekend && "text-primary",
                inRange && "bg-secondary/60 text-white hover:bg-secondary/60",
                isEdge && "bg-secondary text-white hover:bg-secondary"
              )}
            >
              {d.getDate()}
            </button>
          )
        })}
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-[0.55rem] font-semibold uppercase text-primary">
        <span className="size-1.5 rounded-full bg-secondary" /> Your dates
      </p>
    </div>
  )
}
