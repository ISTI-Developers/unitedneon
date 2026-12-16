"use client"

import { Children, useCallback, useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

type Props = {
  children: React.ReactNode                                           // one child per slide (your cards)
  label?: string                                                      // read by screen readers
  className?: string
}

const COPIES = 5                                                      // the slides are repeated; we always rest on the middle copy
const MID = Math.floor(COPIES / 2)

export function CardCarousel({ children, label = "Featured", className }: Props) {
  const slides = Children.toArray(children)
  const n = slides.length
  const scroller = useRef<HTMLDivElement>(null)

  // `pos` = position in the repeated list; `active` = which real slide that is
  const [pos, setPos] = useState(() => MID * n)                      // start on the first card
  const posRef = useRef(pos)
  posRef.current = pos
  const active = pos % n

  const cards = () => Array.from(scroller.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? [])

  const centerOn = useCallback((i: number, smooth: boolean) => {
    const sc = scroller.current
    const el = cards()[i]
    if (!sc || !el) return
    sc.scrollTo({
      left: el.offsetLeft - (sc.clientWidth - el.offsetWidth) / 2,
      behavior: smooth ? "smooth" : "auto",
    })
  }, [])

  // first paint: put the starting card in the middle (keep it there on resize)
  useEffect(() => {
    centerOn(posRef.current, false)
    const onResize = () => centerOn(posRef.current, false)
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [centerOn])

  // on scroll: update the active card, and if the user scrolls to a copy, jump to the middle copy
  const raf = useRef(0)
  const settle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  function onScroll() {
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const sc = scroller.current
      if (!sc) return
      const mid = sc.scrollLeft + sc.clientWidth / 2
      let best = 0
      let dist = Infinity
      cards().forEach((el, i) => {
        const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid)
        if (d < dist) {
          dist = d
          best = i
        }
      })
      setPos(best)
    })

    clearTimeout(settle.current)
    settle.current = setTimeout(() => {
      const p = posRef.current
      if (Math.floor(p / n) !== MID) {
        const home = MID * n + (p % n)
        setPos(home)
        centerOn(home, false)
      }
    }, 140)
  }
  useEffect(() => () => clearTimeout(settle.current), [])

  // go to real slide i, by the shortest way around
  const go = (i: number) => {
    const p = posRef.current
    let target = MID * n + i
    for (let c = 0; c < COPIES; c++) {
      const cand = c * n + i
      if (Math.abs(cand - p) < Math.abs(target - p)) target = cand
    }
    centerOn(target, true)
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label} className={className}>
      <div
        ref={scroller}
        onScroll={onScroll}
        tabIndex={0}
        className="relative flex snap-x snap-mandatory gap-(--gap) overflow-x-auto overscroll-x-contain py-4 outline-none [--card-w:68vw] [--gap:1rem] [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-primary/40 md:[--card-w:26rem] md:[--gap:2rem] [&::-webkit-scrollbar]:hidden"
      >
        {Array.from({ length: COPIES * n }, (_, k) => {
          const i = k % n
          const isReal = Math.floor(k / n) === MID                                    // screen readers only see one copy
          return (
            <div
              key={k}
              data-slide
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
              aria-hidden={isReal ? undefined : true}
              onClick={() => i !== active && go(i)}
              className={cn(
                "w-(--card-w) shrink-0 snap-center transition-[transform,opacity] duration-300 ease-out",
                i === active ? "scale-100 opacity-100" : "scale-90 cursor-pointer opacity-50"
              )}
            >
              {slides[i]}
            </div>
          )
        })}
      </div>

      {/* dots */}
      <div className="mt-4 flex items-center justify-center gap-5">
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to ${i + 1}`}
              aria-current={i === active}
              onClick={() => go(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-primary" : "w-2 bg-secondary/25 hover:bg-secondary/50"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}