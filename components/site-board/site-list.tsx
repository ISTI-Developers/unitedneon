import { SiteCard } from "@/components/site-board/site-card"
import type { Site } from "@/lib/sites"

type Props = {
  sites: Site[]
  selectedId: string | null
  onSelect: (id: string) => void
  hint?: string                                // small line under the heading (the "swipe up" text on mobile)
  collapsed?: boolean                          // true = only the heading + hint (closed mobile sheet)
}

export function SiteList({ sites, selectedId, onSelect, hint, collapsed }: Props) {
  return (
    <div>
      <h2 className="text-lg font-extrabold uppercase md:text-xl">
        [{String(sites.length).padStart(3, "0")}] sites in this area
      </h2>
      {hint && <p className="mt-1 text-xs font-medium uppercase text-secondary/60">{hint}</p>}

      {!collapsed && (
      <ul className="mt-4 grid gap-3 md:grid-cols-2 md:gap-4">
        {sites.map((s) => (
          <li key={s.id}>
            <SiteCard site={s} selected={s.id === selectedId} onSelect={() => onSelect(s.id)} />
          </li>
        ))}
      </ul>
      )}
      {!collapsed && sites.length === 0 && (
        <p className="mt-6 text-sm text-secondary/60">No sites in this category yet.</p>
      )}
    </div>
  )
}
