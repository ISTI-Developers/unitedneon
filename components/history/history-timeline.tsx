"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowDownIcon, ArrowRightIcon } from "@phosphor-icons/react"
import { MotionConfig, motion } from "motion/react"

import { Car } from "@/components/history/car"
import { EraPanel } from "@/components/history/era-panel"
import { HistoryBackdrop } from "@/components/history/history-backdrop"
import { ERAS, HISTORY_INTRO, type CarKind } from "@/lib/history"
import { cn } from "@/lib/utils"

gsap.registerPlugin(useGSAP, ScrollTrigger)
// phones: don't re-measure every time the address bar shows / hides
ScrollTrigger.config({ ignoreMobileResize: true })

function IntroPanel() {
  return (
    <section className="relative z-10 h-full w-screen shrink-0 overflow-hidden text-white">
      {/* photo + grey tint */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: "linear-gradient(to right, black 93%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, black 85%, transparent)",
        }}
      >
        <Image
          data-intro-photo
          src="/IMG_HS3.jpg"
          alt=""
          fill
          sizes="100vw"
          unoptimized
          priority
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative grid h-full place-items-center px-8 text-center">
        <h1
          data-intro-title
          className="max-w-[14ch] text-4xl font-extrabold uppercase leading-[1.05] md:text-[clamp(3rem,5vw,4.5rem)]"
        >
          {HISTORY_INTRO.title}
        </h1>
      </div>

      <div
        aria-hidden="true"
        className="absolute top-[17%] left-1/2 flex -translate-x-1/2 flex-col items-center gap-4 text-white/80"
      >
        <span className="grid size-9 place-items-center rounded-full border border-current md:size-9">
          {/* mobile: down arrow */}
          <motion.span
            className="md:hidden"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDownIcon size={19} weight="bold" className="translate-x-0.35 md:translate-x-0" />
          </motion.span>
          {/* web: right arrow */}
          <motion.span
            className="hidden md:block"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowRightIcon size={19} weight="bold" />
          </motion.span>
        </span>
        <p className="text-xs font-medium uppercase tracking-wide md:text-base">
          <span className="md:hidden">Scroll down</span>
          <span className="hidden md:inline">Scroll to move right</span>
        </p>
      </div>
    </section>
  )
}

export function HistoryTimeline() {
  const root = useRef<HTMLElement>(null)
  const fadeRef = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const carRef = useRef<HTMLDivElement>(null)
  const [carKind, setCarKind] = useState<CarKind | null>(null) // null = intro (no car yet)

  useGSAP(
    () => {
      const section = root.current
      const el = track.current
      if (!section || !el) return

      // the era under the car is at now
      const updateCar = () => {
        const car = carRef.current
        if (!car) return
        const c = car.getBoundingClientRect()
        const worldX = c.left + c.width / 2 - el.getBoundingClientRect().left
        const panel = Array.from(el.querySelectorAll<HTMLElement>("[data-era]")).find(
          (p) => worldX >= p.offsetLeft && worldX < p.offsetLeft + p.offsetWidth
        )
        setCarKind(ERAS.find((e) => e.id === panel?.dataset.era)?.car ?? null)
      }

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // entrance: while the section scrolls up into place (before it pins), the photo zooms out a bit and the title slides up
        gsap.from("[data-intro-photo]", {
          scale: 1.25,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "top top", scrub: true },
        })
        gsap.from("[data-intro-title]", {
          y: 80,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top 85%", end: "top 20%", scrub: true },
        })

        // the blue cover dissolves while the section scrolls up into place
        gsap.fromTo(
          fadeRef.current,
          { opacity: 1 },
          {
            opacity: 0,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "top top", scrub: true },
          }
        )

        // MAIN: pin + move the track sideways
        const distance = () => el.scrollWidth - section.clientWidth
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          onUpdate: updateCar, // runs while the track is actually moving (scrub lags the scroll a bit)
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`, // 1px of scroll = 1px of travel
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true, // re-measure on resize
            onRefresh: updateCar,
          },
        })
      })

      // reduced motion: no pin, the strip just scrolls sideways by hand
      mm.add("(prefers-reduced-motion: reduce)", () => {
        section.style.overflowX = "auto"
        return () => {
          section.style.overflowX = ""
        }
      })

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <MotionConfig reducedMotion="user">
      <section id="history" ref={root} aria-label="Our history" className="relative h-dvh overflow-hidden bg-secondary">
        <div ref={track} className="relative flex h-full w-max will-change-transform">
          <HistoryBackdrop />
          <IntroPanel />
          {ERAS.map((era) => (
            <EraPanel key={era.id} era={era} />
          ))}
        </div>

        {/* dissolves while the section scrolls in */}
        <div
          ref={fadeRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-primary md:bg-[#0a6aa3]"
        />

        {/* the car: it does not travel with the track, move it with left / bottom */}
        <div
          ref={carRef}
          className={cn(
            "pointer-events-none absolute bottom-[13%] left-[30%] z-20 transition-opacity duration-300 md:left-[38%]",
            carKind ? "opacity-100" : "opacity-0"
          )}
        >
          <Car kind={carKind ?? "vintage"} />
        </div>
      </section>
    </MotionConfig>
  )
}