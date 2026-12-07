"use client"

import { useState } from "react"
import { XIcon } from "@phosphor-icons/react"

import { Calendar } from "@/components/site-board/calendar"
import { Button } from "@/components/ui/button"
import type { Site } from "@/lib/sites"

const fmt = (d: Date | null) =>
  d ? `${String(d.getMonth() + 1).padStart(2, "0")} / ${String(d.getDate()).padStart(2, "0")}` : "MM / DD"

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <label className="block rounded-lg border border-secondary/30 px-3 py-2 focus-within:border-secondary">
      <span className="block text-[0.6rem] font-semibold uppercase text-secondary/60">{label}</span>
      <input type={type} className="h-5 w-full bg-transparent text-sm outline-none" />
    </label>
  )
}

type Props = { site: Site; onClose: () => void }

// "Request availability" form
export function AvailabilityPanel({ site, onClose }: Props) {
  const [start, setStart] = useState<Date | null>(null)
  const [end, setEnd] = useState<Date | null>(null)

  // 1st click = start, 2nd click = end (or a new start if it's earlier)
  function pick(d: Date) {
    if (!start || end) {
      setStart(d)
      setEnd(null)
    } else if (d < start) {
      setStart(d)
    } else {
      setEnd(d)
    }
  }

  return (
    <form onSubmit={(e) => e.preventDefault()} className="relative">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-0 top-0 grid size-7 place-items-center rounded-full border border-secondary/30 hover:bg-secondary/10"
      >
        <XIcon size={12} weight="bold" />
      </button>

      <p className="text-xs font-bold uppercase text-primary">Request availability</p>
      <h2 className="mt-1 text-2xl font-extrabold uppercase leading-none">{site.name}</h2>
      <p className="mt-1 text-xs text-secondary/60">{site.place}</p>

      {/* the selected range */}
      <div className="mt-4 grid grid-cols-2 divide-x divide-secondary/30 rounded-full border border-secondary/40 py-2">
        <div className="px-5">
          <p className="text-[0.6rem] font-bold uppercase">Start</p>
          <p className="text-xs font-semibold text-primary">{fmt(start)}</p>
        </div>
        <div className="px-5">
          <p className="text-[0.6rem] font-bold uppercase">End</p>
          <p className="text-xs font-semibold text-primary">{fmt(end)}</p>
        </div>
      </div>

      <div className="mt-4">
        <Calendar start={start} end={end} onPick={pick} />
      </div>

      <div className="mt-4 space-y-2">
        <Field label="Name" />
        <Field label="Email address" type="email" />
        <Field label="What are you advertising?" />
      </div>

      <div className="mt-4 text-center">
        <Button type="submit" variant="pill-solid" size="pill-sm">
          Request availability
        </Button>
        <p className="mt-3 text-[0.55rem] uppercase text-secondary/60">
          This is a request, not a booking. We reply within [24 hrs].
        </p>
      </div>
    </form>
  )
}
