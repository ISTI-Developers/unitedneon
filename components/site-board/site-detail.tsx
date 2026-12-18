import Image from "next/image"
import { CheckCircleIcon, ClockIcon, ImageSquareIcon, ShoppingCartIcon, XIcon } from "@phosphor-icons/react/dist/ssr"

import { Button } from "@/components/ui/button"
import { rangeLabel, type SearchState } from "@/lib/site-search"
import { SIZE_LABEL, type Site } from "@/lib/sites"

type Props = {
  site: Site
  dates: Pick<SearchState, "start" | "end" | "months">                  // from the search
  inCart: boolean
  onToggleCart: () => void
  onEditDates: () => void                                              // opens the search drawer
  onClose: () => void
}

// individual site view: photo, details, the dates from the search, add to cart
export function SiteDetail({ site, dates, inCart, onToggleCart, onEditDates, onClose }: Props) {
  const Icon = site.status === "limited" ? ClockIcon : CheckCircleIcon

  // placeholder details, swap for real fields later
  const details: [string, string][] = [
    ["Format", site.category],
    ["Size", SIZE_LABEL[site.size]],
    ["City", site.city],
  ]

  return (
    <article className="relative">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full bg-white/90 shadow hover:bg-white"
      >
        <XIcon size={12} weight="bold" />
      </button>

      {/* photo: swap for the real one (site.img) */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-secondary/10 md:aspect-video">
        {site.img ? (
          <Image src={site.img} alt={site.name} fill sizes="(min-width: 768px) 20rem, 90vw" className="object-cover" />
        ) : (
          <ImageSquareIcon weight="fill" aria-hidden="true" className="absolute inset-0 m-auto size-12 text-primary/40" />
        )}
      </div>

      <p className="mt-4 text-xs font-bold uppercase text-primary">{site.category}</p>
      <h2 className="mt-1 text-2xl font-extrabold uppercase leading-none">{site.name}</h2>
      <p className="mt-1 text-xs text-secondary/60">{site.place}</p>

      <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold">
        <Icon size={14} weight="fill" className="shrink-0" />
        {site.note}
      </p>
      <p className="mt-1 text-sm">
        <span className="font-bold">{site.rate}</span> <span className="text-secondary/60">/ month</span>
      </p>

      <dl className="mt-4 divide-y divide-secondary/10 border-y border-secondary/10 text-xs">
        {details.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2">
            <dt className="font-semibold uppercase text-secondary/60">{k}</dt>
            <dd className="text-right font-semibold">{v}</dd>
          </div>
        ))}
      </dl>

      {/* the dates from the search */}
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-secondary/30 px-4 py-2.5">
        <div>
          <p className="text-[0.6rem] font-bold uppercase">Your dates</p>
          <p className="text-xs font-semibold text-primary">{rangeLabel(dates)}</p>
        </div>
        <button type="button" onClick={onEditDates} className="text-xs font-semibold underline">
          Change
        </button>
      </div>

      {/* sticks to the bottom of the panel / drawer so add to cart is always visible */}
      <div className="sticky bottom-0 mt-4 bg-white pb-1 pt-3 text-center">
        <Button
          type="button"
          onClick={onToggleCart}
          aria-pressed={inCart}
          variant={inCart ? "pill-outline" : "pill-solid"}
          size="pill"
          className="w-full gap-2"
        >
          <ShoppingCartIcon weight="bold" />
          {inCart ? "Remove from cart" : "Add to cart"}
        </Button>
        <p className="mt-3 text-[0.55rem] uppercase text-secondary/60">
          This is a request, not a booking. We reply within [24 hrs].
        </p>
      </div>
    </article>
  )
}
