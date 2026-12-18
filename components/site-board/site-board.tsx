"use client"

import { useState } from "react"

import { SearchDrawer } from "@/components/site-board/search-drawer"
import { SiteBoardMap } from "@/components/site-board/site-board-map"
import { SiteHome } from "@/components/site-board/site-home"
import { usePersistentState } from "@/hooks/use-persistent-state"
import { INITIAL_BOARD, filterSites, type BoardState, type SearchState } from "@/lib/site-search"
import { SITES } from "@/lib/sites"

// site board = 2 pages on one route
export function SiteBoard() {
  const [board, setBoard, ready] = usePersistentState<BoardState>("unai:site-board", INITIAL_BOARD, "session")
  const [cart, setCart] = usePersistentState<string[]>("unai:cart", [], "local")
  const [searchOpen, setSearchOpen] = useState(false)

  // wait for the saved state, so the first page doesn't flash before the board
  if (!ready) return <main className="h-dvh bg-white" />

  const search: SearchState = { where: board.where, start: board.start, end: board.end, months: board.months }

  const runSearch = (next: SearchState) =>
  setBoard((b) => ({
    ...b,
    ...next,
    stage: "board",
    selectedId: filterSites(next.where).some((s) => s.id === b.selectedId) ? b.selectedId : null,
  }))

  const toggleCart = (id: string) =>
    setCart((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  return (
    <>
      {board.stage === "home" ? (
        <SiteHome
          onFind={() => setSearchOpen(true)}
          onPickCity={(city) => runSearch({ ...search, where: city })}
          onPickSite={(id) => {
            // show every site and open this one
            const site = SITES.find((s) => s.id === id)
            setBoard((b) => ({ ...b, where: "", stage: "board", selectedId: site ? id : null }))
          }}
        />
      ) : (
        <SiteBoardMap
          search={search}
          selectedId={board.selectedId}
          onSelect={(id) => setBoard((b) => ({ ...b, selectedId: id }))}
          cart={cart}
          onToggleCart={toggleCart}
          onEditSearch={() => setSearchOpen(true)}
          onBack={() => setBoard((b) => ({ ...b, stage: "home", selectedId: null }))}
        />
      )}

      <SearchDrawer open={searchOpen} onOpenChange={setSearchOpen} value={search} onSearch={runSearch} />
    </>
  )
}
