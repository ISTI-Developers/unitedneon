"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowRightIcon, CaretLeftIcon, CaretRightIcon, ImageSquareIcon, MagnifyingGlassIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Container } from "@/components/container"
import { useMediaQuery } from "@/hooks/use-media-query"
import { NEARBY_TABS, POPULAR_LOCATIONS, SITES, type Nearby } from "@/lib/sites"
import { cn } from "@/lib/utils"

// web = columns in one row | mobile = rows (fewer rows on short phones)
const NEARBY_PER_PAGE = {
  web: 5,
  tallPhone: 4,                                                          // phone at least 800px tall
  midPhone: 4,                                                           // 680–799px
  shortPhone: 3,                                                         // under 680px
}

type Props = {
  onFind: () => void                                                     // opens the search drawer
  onPickCity: (city: string) => void                                     // a popular location was tapped
  onPickSite: (id: string) => void                                       // a nearby site was tapped
}

// a swipeable row (scroll-snap) + mouse drag
function ScrollRow({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null)
  const [atEnd, setAtEnd] = useState(false)
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 })

  const update = () => {
    const el = ref.current
    if (el) setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8)
  }

  useEffect(() => {
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [children])

  // mouse drag (touch already scrolls by itself)
  function onPointerDown(e: React.PointerEvent<HTMLUListElement>) {
    if (e.pointerType !== "mouse" || e.button !== 0 || !ref.current) return
    drag.current = { down: true, moved: false, x: e.clientX, left: ref.current.scrollLeft }
  }

  function onPointerMove(e: React.PointerEvent<HTMLUListElement>) {
    const d = drag.current
    const el = ref.current
    if (!d.down || !el) return
    const dx = e.clientX - d.x
    if (!d.moved) {
      if (Math.abs(dx) < 5) return                                  // a small shake is still a click
      d.moved = true
      setDragging(true)
      el.style.scrollSnapType = "none"                              // no snapping while the card follows the mouse
      el.setPointerCapture(e.pointerId)
    }
    el.scrollLeft = d.left - dx
  }

  function endDrag() {
    const el = ref.current
    drag.current.down = false
    if (el) el.style.scrollSnapType = ""                            // snaps to the nearest card again
    setDragging(false)
  }

  // after a drag, don't count the release as a click on a city
  function onClickCapture(e: React.MouseEvent) {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  return (
    <div className={cn("relative", className)}>
      <ul
        ref={ref}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={cn(
          "-mx-5 flex h-full snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:gap-4 md:px-8 [&::-webkit-scrollbar]:hidden",
          "md:cursor-grab md:select-none",
          dragging && "md:cursor-grabbing"
        )}
      >
        {children}
      </ul>

      {!atEnd && (
        <button
          type="button"
          aria-label="See more"
          onClick={() => ref.current?.scrollBy({ left: ref.current.clientWidth * 0.7, behavior: "smooth" })}
          className="absolute right-2 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-secondary text-primary-100 shadow-lg transition-transform hover:scale-105 md:grid"
        >
          <ArrowRightIcon size={18} weight="bold" />
        </button>
      )}
    </div>
  )
}

// photo slot: swap for Img
function Photo({ img, className }: { img?: string; className?: string }) {
  return (
    <div className={cn("relative aspect-square overflow-hidden rounded-2xl bg-secondary/10", className)}>
      {img ? (
        <Image src={img} alt="" fill sizes="(min-width: 768px) 16rem, 45vw" className="object-cover" />
      ) : (
        <ImageSquareIcon weight="fill" aria-hidden="true" className="absolute inset-0 m-auto size-1/3 max-h-10 max-w-10 text-primary/40" />
      )}
    </div>
  )
}

// first page of the site board: Popular locations + nearby sites + find a site button
export function SiteHome({ onFind, onPickCity, onPickSite }: Props) {
  const [tab, setTab] = useState<Nearby>(NEARBY_TABS[0])
  const [page, setPage] = useState(0)

  const isMobile = useMediaQuery("(max-width: 767px)")
  const tall = useMediaQuery("(min-height: 800px)")
  const mid = useMediaQuery("(min-height: 680px)")
  const perPage = !isMobile
    ? NEARBY_PER_PAGE.web
    : tall
      ? NEARBY_PER_PAGE.tallPhone
      : mid
        ? NEARBY_PER_PAGE.midPhone
        : NEARBY_PER_PAGE.shortPhone

  const all = SITES.filter((s) => s.near === tab)
  const pages = Math.max(1, Math.ceil(all.length / perPage))
  const current = Math.min(page, pages - 1)
  const nearby = all.slice(current * perPage, (current + 1) * perPage)

  return (
    <main className="flex h-dvh flex-col bg-white pt-(--header-h) text-secondary">
      {/* soft shadow under the header, same as the board */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-(--header-h) z-40 h-1 bg-linear-to-b from-black/10 to-transparent"
      />

      {/* the two sections share the height | justify-center-safe: centered, and it can still scroll on a very short screen */}
      <Container className="flex min-h-0 flex-1 flex-col justify-center-safe gap-[clamp(0.75rem,3dvh,2rem)] overflow-y-auto py-[clamp(0.5rem,2dvh,1.5rem)]">
        {/* popular locations */}
       <section aria-labelledby="popular-heading" className="flex min-h-0 flex-[1.5] flex-col md:flex-[2.3]">
          <h2 id="popular-heading" className="shrink-0 text-lg font-extrabold text-primary uppercase md:text-2xl">
            Popular locations
          </h2>
          <ScrollRow className="mt-[clamp(0.5rem,1.5dvh,1rem)] max-h-52 min-h-24 flex-1 md:max-h-[28rem]">
            {POPULAR_LOCATIONS.map((p) => (
              <li key={p.id} className="aspect-[5/4] h-full shrink-0 snap-start md:aspect-square">
                <button type="button" onClick={() => onPickCity(p.city)} className="relative block h-full w-full text-left">
                  <Photo img={p.img} className="h-full w-full" />
                  <span className="absolute inset-x-0 bottom-0 rounded-b-2xl bg-linear-to-t from-black/60 to-transparent px-3 pb-3 pt-8 text-sm font-bold uppercase text-white md:text-base">
                    {p.city}
                  </span>
                </button>
              </li>
            ))}
          </ScrollRow>
        </section>

        {/* nearby sites */}
        <section aria-labelledby="nearby-heading" className="flex min-h-0 flex-[3] flex-col">
          <h2 id="nearby-heading" className="shrink-0 text-lg font-extrabold text-primary uppercase md:text-2xl">
            Nearby sites
          </h2>

          <div
            role="tablist"
            aria-label="Nearby"
            className="-mx-5 mt-[clamp(0.25rem,1dvh,0.75rem)] flex shrink-0 snap-x gap-2 overflow-x-auto scroll-px-5 px-5 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {NEARBY_TABS.map((t) => (
              <Button
                key={t}
                type="button"
                role="tab"
                aria-selected={t === tab}
                variant={t === tab ? "pill-solid" : "pill-outline"}
                size="pill-sm"
                className="snap-start"
                onClick={(e) => {
                  setTab(t)
                  setPage(0)
                  e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" })
                }}
              >
                {t}
              </Button>
            ))}
          </div>

          {/* mobile: rows (photo left) that share the height | web: columns (photo on top) */}
          <ul
            className="mt-[clamp(0.5rem,1.5dvh,1rem)] grid max-h-[26rem] min-h-0 flex-1 content-start gap-[clamp(0.25rem,1dvh,0.75rem)] md:grid-rows-1 md:gap-4"
            style={
              isMobile
                ? { gridTemplateRows: `repeat(${perPage}, minmax(0, 1fr))` }
                : { gridTemplateColumns: `repeat(${perPage}, minmax(0, 1fr))` }
            }
          >
            {nearby.map((s) => (
              <li key={s.id} className="min-h-0">
                <button
                  type="button"
                  onClick={() => onPickSite(s.id)}
                  className="flex h-full w-full items-center gap-3 text-left md:flex-col md:items-stretch md:gap-2"
                >
                  <Photo
                    img={s.img}
                    className="aspect-square h-full max-h-20 shrink-0 rounded-xl md:aspect-auto md:h-auto md:max-h-none md:min-h-0 md:w-full md:flex-1"
                  />
                  <span className="min-w-0 overflow-hidden">
                    <span className="block truncate text-sm font-bold uppercase">{s.name}</span>
                    <span className="block truncate text-xs text-secondary/60">{s.place}</span>
                    <span className="hidden text-xs md:mt-1 md:block">
                      <span className="font-bold">{s.rate}</span> <span className="text-secondary/60">/ month</span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
            {nearby.length === 0 && <li className="text-sm text-secondary/60">No sites here yet.</li>}
          </ul>

          {/* pagination: the space is always kept, so the rows keep the same size with or without a second page */}
          <nav
            aria-label="Nearby sites pages"
            aria-hidden={pages <= 1}
            className={cn(
              "mt-[clamp(0.25rem,1.2dvh,1rem)] flex h-8 shrink-0 items-center justify-center gap-4",
              pages <= 1 && "invisible"
            )}
          >
            <button
              type="button"
              aria-label="Previous page"
              disabled={current === 0}
              onClick={() => setPage(current - 1)}
              className="grid size-8 place-items-center rounded-full border border-secondary/30 transition-colors hover:bg-secondary/5 disabled:pointer-events-none disabled:opacity-30"
            >
              <CaretLeftIcon size={14} weight="bold" />
            </button>
            <p aria-live="polite" className="text-xs font-bold uppercase">
              {current + 1} <span className="text-secondary/50">/ {pages}</span>
            </p>
            <button
              type="button"
              aria-label="Next page"
              disabled={current === pages - 1}
              onClick={() => setPage(current + 1)}
              className="grid size-8 place-items-center rounded-full border border-secondary/30 transition-colors hover:bg-secondary/5 disabled:pointer-events-none disabled:opacity-30"
            >
              <CaretRightIcon size={14} weight="bold" />
            </button>
          </nav>
        </section>
      </Container>

      {/* "Find a site" */}
      <div className="shrink-0 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2">
        <button
          type="button"
          onClick={onFind}
          aria-haspopup="dialog"
          className="mx-auto flex w-full max-w-md items-center gap-3 rounded-full bg-secondary py-2.5 pl-6 pr-2.5 text-left text-white shadow-lg transition-colors hover:bg-secondary/90 md:max-w-xl"
        >
          <span className="flex-1 text-sm font-extrabold uppercase text-primary-100">Find a site</span>
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-primary-100 text-primary-100">
            <MagnifyingGlassIcon size={18} weight="bold" />
          </span>
        </button>
      </div>
    </main>
  )
}
