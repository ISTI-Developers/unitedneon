"use client"

import { useMemo, useState } from "react"
import { ArrowLeftIcon, MagnifyingGlassIcon, ShoppingCartIcon } from "@phosphor-icons/react"
import { AnimatePresence, motion } from "motion/react"

import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer"
import { useMediaQuery } from "@/hooks/use-media-query"

import { SiteDetail } from "@/components/site-board/site-detail"
import { SiteList } from "@/components/site-board/site-list"
import { CategoryTabs } from "@/components/products/category-tabs"
import { MapPlaceholder } from "@/components/products/map-placeholder"
import { filterSites, rangeLabel, type SearchState } from "@/lib/site-search"
import { SITES, SITE_CATEGORIES } from "@/lib/sites"
import { cn } from "@/lib/utils"

type Props = {
  search: SearchState
  selectedId: string | null
  onSelect: (id: string | null) => void
  cart: string[]
  onToggleCart: (id: string) => void
  onEditSearch: () => void                                              // opens the search drawer
  onBack: () => void                                                    // back to the first page
}

// web: list | map (+ site view floating on the right) | mobile: full map with a bottom sheet; picking a site opens its view
export function SiteBoardMap({ search, selectedId, onSelect, cart, onToggleCart, onEditSearch, onBack }: Props) {
  const [category, setCategory] = useState<string>(SITE_CATEGORIES[0])
  const [expanded, setExpanded] = useState(false) // mobile sheet

  // the search + the category pill both filter the same list
  const sites = useMemo(
    () => filterSites(search.where).filter((s) => s.category === category),
    [search.where, category]
  )

  const selected = SITES.find((s) => s.id === selectedId) ?? null
  const isMobile = useMediaQuery("(max-width: 767px)")

  function select(id: string) {
    onSelect(id)
    setExpanded(true)
  }

  const detail = selected && (
    <SiteDetail
      site={selected}
      dates={search}
      inCart={cart.includes(selected.id)}
      onToggleCart={() => onToggleCart(selected.id)}
      onEditDates={onEditSearch}
      onClose={() => onSelect(null)}
    />
  )

  return (
    // white strip on top
    <main className="flex h-dvh flex-col bg-white pt-(--header-h) text-secondary">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-(--header-h) z-40 h-1 bg-linear-to-b from-black/10 to-transparent"
      />
      <div className="relative min-h-0 flex-1 md:flex md:flex-col">
        {/* controls: over the map on mobile, in their own row on web */}
        <div className="absolute inset-x-0 top-0 z-20 space-y-2 px-4 pt-3 md:relative md:space-y-3 md:px-8 md:pb-4">
          <div className="flex items-center gap-2 md:mx-auto md:max-w-3xl">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to start"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-secondary shadow-lg transition-colors hover:bg-secondary/5"
            >
              <ArrowLeftIcon size={18} weight="bold" />
            </button>

            {/* search summary: tap to change the search */}
            <button
              type="button"
              onClick={onEditSearch}
              aria-haspopup="dialog"
              className="flex min-w-0 flex-1 items-center gap-3 rounded-full bg-secondary py-2 pl-5 pr-2 text-left text-white shadow-lg"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-extrabold uppercase text-primary-100">
                  {search.where || "Anywhere"}
                </span>
                <span className="block truncate text-[0.7rem] uppercase text-white/70">{rangeLabel(search)}</span>
              </span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary-100 text-primary-100">
                <MagnifyingGlassIcon size={16} weight="bold" />
              </span>
            </button>

            {/* cart (placeholder: just the count for now) */}
            <button
              type="button"
              aria-label={`Cart, ${cart.length} ${cart.length === 1 ? "site" : "sites"}`}
              className="relative grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-primary-100 shadow-lg"
            >
              <ShoppingCartIcon size={20} weight="bold" />
              {cart.length > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[0.65rem] font-bold text-white">
                  {cart.length}
                </span>
              )}
            </button>
          </div>

          {/* pills: only billboard for now (the rest are commented out in lib/sites.ts) */}
          <CategoryTabs
            categories={SITE_CATEGORIES}
            onChange={setCategory}
            className="min-w-0 flex-nowrap overflow-x-auto py-1 [scrollbar-width:none] md:mx-auto md:max-w-3xl"
          />
        </div>

        {/* body */}
        <div className="absolute inset-0 md:static md:grid md:min-h-0 md:flex-1 md:grid-cols-[minmax(24rem,40%)_1fr] md:border-t md:border-secondary/20">
          {/* web: list column */}
          <aside className="hidden min-h-0 overflow-y-auto border-r border-secondary/20 p-6 md:block">
            <SiteList sites={sites} selectedId={selectedId} onSelect={select} />
          </aside>

          {/* map with the markers (+ web site view) */}
          <div className="relative h-full">
            <MapPlaceholder
              grid
              markers={sites.map((s) => s.pin)}
              className="h-full rounded-none border-0 bg-[#dfe7ec] text-secondary"
            />

            <AnimatePresence>
              {selected && (
                <motion.aside
                  key={selected.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute right-4 top-4 hidden max-h-[calc(100%-2rem)] w-80 overflow-y-auto rounded-xl bg-white p-4 shadow-xl md:block"
                >
                  {detail}
                </motion.aside>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* mobile: blur behind the open sheet */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              key="sheet-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setExpanded(false)}
              className="absolute inset-0 z-10 bg-secondary/20 backdrop-blur-sm md:hidden"
            />
          )}
        </AnimatePresence>

        {/* mobile: bottom sheet */}
        <motion.section
          initial={false}
          animate={{ height: expanded ? "72%" : 112 }}
          transition={{ type: "spring", stiffness: 320, damping: 34 }}
          className="absolute inset-x-0 bottom-0 z-30 flex flex-col rounded-t-3xl bg-white shadow-[0_-8px_24px_rgba(0,0,0,0.18)] md:hidden"
        >
          <motion.button
            type="button"
            aria-label={expanded ? "Collapse list" : "Expand list"}
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
            onPanEnd={(_, info) => {
              if (info.offset.y < -30) setExpanded(true)
              if (info.offset.y > 30) setExpanded(false)
            }}
            style={{ touchAction: "none" }}
            className="grid h-8 shrink-0 place-items-center"
          >
            <span className="h-1 w-16 rounded-full bg-secondary/25" />
          </motion.button>

          <div className={cn("min-h-0 flex-1 overflow-y-auto px-5 pb-6", !expanded && "overflow-hidden")}>
            <SiteList
              sites={sites}
              selectedId={selectedId}
              onSelect={select}
              hint={expanded ? undefined : "Swipe up to see the list"}
              collapsed={!expanded}
            />
          </div>
        </motion.section>

        {/* mobile: the site view opens in a drawer */}
        <Drawer open={isMobile && !!selected} onOpenChange={(open) => !open && onSelect(null)}>
          <DrawerContent className="max-h-[90dvh] bg-white text-secondary">
            <DrawerTitle className="sr-only">{selected?.name ?? "Site"}</DrawerTitle>
            <DrawerDescription className="sr-only">Site details, your dates and add to cart</DrawerDescription>
            {selected && <div className="overflow-y-auto px-5 pb-8 pt-4">{detail}</div>}
          </DrawerContent>
        </Drawer>
      </div>
    </main>
  )
}
