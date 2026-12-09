"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "motion/react"

import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer"
import { useMediaQuery } from "@/hooks/use-media-query"

import { AvailabilityPanel } from "@/components/site-board/availability-panel"
import { SearchBar } from "@/components/site-board/search-bar"
import { SiteList } from "@/components/site-board/site-list"
import { CategoryTabs } from "@/components/products/category-tabs"
import { MapPlaceholder } from "@/components/products/map-placeholder"
import { SITES, SITE_CATEGORIES, SITE_SIZES } from "@/lib/sites"
import { cn } from "@/lib/utils"

// placeholder pins, in % of the map
const MARKERS = [
  { x: 30, y: 35 },
  { x: 55, y: 28 },
  { x: 62, y: 58 },
  { x: 40, y: 66 },
]

// Format uses the same list as the category tabs ("" = all formats)
const FORMATS = [
  { value: "", label: "All formats" },
  ...SITE_CATEGORIES.filter((c) => c !== "All").map((c) => ({ value: c, label: c })),
]

// web: [ list | map (+ request panel floating on the right) ] | mobile: full map with a bottom sheet (peek → open); picking a site shows the form
export function SiteBoard() {
  const [category, setCategory] = useState<string>("All")
  const [where, setWhere] = useState("")
  const [size, setSize] = useState("") // "" = any size
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [expanded, setExpanded] = useState(false) // mobile sheet

  // category tabs + the search bar fields all filter the same list
  const sites = useMemo(() => {
    const q = where.trim().toLowerCase()
    return SITES.filter(
      (s) =>
        (category === "All" || s.category === category) &&
        (!q || s.city.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)) &&
        (!size || s.size === size)
    )
  }, [category, where, size])

  const selected = SITES.find((s) => s.id === selectedId) ?? null
  const isMobile = useMediaQuery("(max-width: 767px)")

  function select(id: string) {
    setSelectedId(id)
    setExpanded(true)
  }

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
          <SearchBar
            value={{ where, format: category === "All" ? "" : category, size }}
            onChange={(f) => {
              setWhere(f.where)
              setCategory(f.format || "All")
              setSize(f.size)
            }}
            formats={FORMATS}
            sizes={SITE_SIZES}
            resultCount={sites.length}
          />
          <CategoryTabs
            categories={SITE_CATEGORIES}
            onChange={setCategory}
            className="min-w-0 flex-nowrap overflow-x-auto py-1 [scrollbar-width:none]"
          />
        </div>

        {/* body */}
        <div className="absolute inset-0 md:static md:grid md:min-h-0 md:flex-1 md:grid-cols-[minmax(24rem,40%)_1fr] md:border-t md:border-secondary/20">
          {/* web: list column */}
          <aside className="hidden min-h-0 overflow-y-auto border-r border-secondary/20 p-6 md:block">
            <SiteList sites={sites} selectedId={selectedId} onSelect={select} />
          </aside>

          {/* map (+ web request panel) */}
          <div className="relative h-full">
            <MapPlaceholder
              grid
              markers={MARKERS}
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
                  className="absolute right-4 top-4 hidden max-h-[calc(100%-2rem)] w-80 overflow-y-auto rounded-xl bg-white p-5 shadow-xl md:block"
                >
                  <AvailabilityPanel site={selected} onClose={() => setSelectedId(null)} />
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

        {/* mobile: the request form opens in a drawer */}
        <Drawer
          open={isMobile && !!selected}
          onOpenChange={(open) => !open && setSelectedId(null)}
        >
          <DrawerContent className="max-h-[90dvh] bg-white text-secondary">
            <DrawerTitle className="sr-only">Request availability</DrawerTitle>
            <DrawerDescription className="sr-only">Pick your dates and send a request</DrawerDescription>
            {selected && (
              <div className="overflow-y-auto px-5 pb-8 pt-4">
                <AvailabilityPanel site={selected} onClose={() => setSelectedId(null)} />
              </div>
            )}
          </DrawerContent>
        </Drawer>
      </div>
    </main>
  )
}