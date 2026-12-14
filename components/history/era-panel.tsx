import Image from "next/image"

import { Polaroid } from "@/components/history/polaroid"
import type { Era } from "@/lib/history"
import { cn } from "@/lib/utils"

// sign between the black & white and the color eras
function MarkerSign({ era }: { era: Era }) {
  return (
    <div className="absolute bottom-[22%] left-1/2 flex -translate-x-1/2 flex-col items-center">
      <div className="w-[min(72vw,22rem)] border-4 border-white bg-primary px-6 py-5 text-center text-white shadow-xl">
        <p className="text-[0.6rem] font-bold uppercase tracking-widest">{era.title}</p>
        <p className="mt-1 text-3xl font-extrabold md:text-5xl">{era.year}</p>
        <p className="mt-1 text-[0.6rem] uppercase tracking-widest text-white/80">{era.text}</p>
      </div>
      <div className="h-[16vh] w-2 bg-linear-to-b from-[#5a5f66] to-[#2a2d31]" />
    </div>
  )
}

function Media({ era }: { era: Era }) {
  const photo = era.img ? (
    <Image
      src={era.img}
      alt={era.title}
      fill
      sizes="(min-width: 768px) 20vw, 42vw"
      className={cn("object-cover", era.mono && "grayscale")}
    />
  ) : null

  if (era.kind === "map") {
    return (
      <div className="relative aspect-[16/10] w-[46vw] shrink-0 border-4 border-white bg-white/60 shadow-xl md:w-[26vw]">
        {photo}
      </div>
    )
  }

  return (
    <Polaroid tilt={era.tilt} className="w-[40vw] max-w-[18rem] shrink-0 md:w-[19vw]">
      <div className="relative aspect-square bg-secondary/15">{photo}</div>
    </Polaroid>
  )
}

function Text({ era }: { era: Era }) {
  return (
    <div className="min-w-0 flex-1 md:w-[16vw] md:flex-none">
      <h3 className="text-xs font-extrabold uppercase md:text-sm">{era.title}</h3>
      <p className="mt-1 text-[0.65rem] leading-relaxed text-secondary/70 md:text-xs">{era.text}</p>
    </div>
  )
}

// one screen wide | 'data-era' / 'data-car' are hooks for later GSAP work.
export function EraPanel({ era }: { era: Era }) {
  const textFirst = era.kind === "map"

  return (
    <section data-era={era.id} className="relative z-10 h-full w-screen shrink-0 text-secondary">
      {era.kind === "marker" ? (
        <MarkerSign era={era} />
      ) : (
        <div className="absolute inset-x-0 bottom-[38%] top-[12%] flex flex-col justify-center gap-3 px-[6vw] md:flex-row md:items-center md:gap-[4vw]">
          <p className="text-7xl font-extrabold leading-none tracking-tight text-secondary/25 md:text-[clamp(5rem,12vw,11rem)]">
            {era.year}
          </p>
          {/* mobile: photo + text side by side under the year | web: joins the row */}
          <div className="flex items-start gap-4 md:contents">
            {textFirst && <Text era={era} />}
            <Media era={era} />
            {!textFirst && <Text era={era} />}
          </div>
        </div>
      )}

    </section>
  )
}
