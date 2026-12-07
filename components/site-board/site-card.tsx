import { CheckCircleIcon, ClockIcon } from "@phosphor-icons/react"

import type { Site } from "@/lib/sites"
import { cn } from "@/lib/utils"

type Props = { site: Site; selected: boolean; onSelect: () => void }

// mobile: photo on the left, text on the right | web: photo on top, text under it
export function SiteCard({ site, selected, onSelect }: Props) {
  const Icon = site.status === "limited" ? ClockIcon : CheckCircleIcon

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex w-full gap-3 rounded-xl border-2 p-1.5 text-left transition-colors md:flex-col md:gap-2 md:p-2",
        selected ? "border-secondary bg-secondary/5" : "border-transparent hover:bg-secondary/5"
      )}
    >
      {/* photo: put <Image fill className="object-cover" /> here */}
      <div className="relative aspect-[4/3] w-36 shrink-0 overflow-hidden rounded-lg bg-secondary/10 md:w-full" />

      <div className="min-w-0 self-center md:self-auto md:px-1 md:pb-1">
        <p className="text-sm font-bold uppercase md:text-base">{site.name}</p>
        <p className="mt-0.5 text-xs text-secondary/60">{site.place}</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold">
          <Icon size={14} weight="fill" className="shrink-0" />
          {site.note}
        </p>
        <p className="mt-1 text-xs">
          <span className="font-bold">{site.rate}</span>{" "}
          <span className="text-secondary/60">/ month</span>
        </p>
      </div>
    </button>
  )
}
