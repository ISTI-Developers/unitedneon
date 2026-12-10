import { cn } from "@/lib/utils"
import { ContactSkyline } from "@/components/contact/contact-skyline"

// Scene colors
const SKY = "linear-gradient(to bottom, #233345 0%, #233345 30%, #1f3f5b 100%)"
const GROUND = "linear-gradient(to bottom, #0d2537 0%, #174a6d 35%, #1d6791 70%, #1a5c85 100%)"
// Road: narrow at the horizon, widens toward the viewer, fades out
const ROAD_SHAPE = "polygon(47% 0, 53% 0, 100% 100%, 0 100%)"
const ROAD_FILL = "linear-gradient(to bottom, rgba(64,176,230,0.5) 0%, rgba(64,176,230,0) 100%)"

// City silhouette (swap for an SVG/PNG asset later)
const SKYLINE =
  "polygon(0 100%, 0 62%, 4% 62%, 4% 40%, 8% 40%, 8% 56%, 12% 56%, 12% 24%, 16% 24%, 16% 50%, 20% 50%, 20% 34%, 25% 34%, 25% 60%, 29% 60%, 29% 44%, 33% 44%, 33% 12%, 38% 12%, 38% 52%, 42% 52%, 42% 30%, 46% 30%, 46% 58%, 51% 58%, 51% 20%, 55% 20%, 55% 46%, 60% 46%, 60% 36%, 64% 36%, 64% 14%, 69% 14%, 69% 54%, 73% 54%, 73% 28%, 78% 28%, 78% 60%, 82% 60%, 82% 42%, 87% 42%, 87% 22%, 91% 22%, 91% 56%, 95% 56%, 95% 38%, 100% 38%, 100% 100%)"

const FRAMES = [
  { layer: "frame-back", label: "Billboard 1", cls: "z-10 left-[30%] top-[21%] w-[44%] md:left-[18%] md:top-[17%] md:w-[38%]" },
  { layer: "frame-street", label: "Billboard 2", cls: "z-20 left-[6%] top-[24%] w-[46%] md:left-[4%] md:top-[25%] md:w-[34%]" },
  { layer: "frame-life", label: "Billboard 3", cls: "z-10 left-[48%] top-[22%] w-[46%] md:left-[52%] md:top-[21%] md:w-[40%]" },
  { layer: "frame-times", label: "Billboard 4", cls: "z-20 left-[56%] top-[27%] w-[40%] md:left-[58%] md:top-[28%] md:w-[36%]" },
]

const POLES = [
  "left-[52%] top-[28%] h-[24%] md:left-[37%] md:top-[28%] md:h-[30%]",
  "left-[28%] top-[31%] h-[21%] md:left-[21%] md:top-[33%] md:h-[25%]",
  "left-[68%] top-[29%] h-[23%] md:left-[72%] md:top-[31%] md:h-[27%]",
  "left-[80%] top-[33%] h-[20%] md:left-[77%] md:top-[38%] md:h-[20%]",
]

export function Hero() {
  return (
    <section className="bg-secondary text-white">
      <div
        className="relative mx-auto aspect-[2/5] w-full max-w-[1440px] overflow-hidden md:aspect-[5/7]"
        style={{ background: SKY }}
      >
        {/* Ground – starts at the horizon, dark → light blue */}
        <div
          data-layer="ground"
          className="absolute inset-x-0 bottom-0 top-[41%] md:top-[46%]"
          style={{ background: GROUND }}
        />

        {/* Far skyline, sitting on the horizon */}
        <div
          data-layer="skyline-far"
          className="absolute inset-x-0 top-[34%] h-[7%] text-[#1b3650] md:top-[40%] md:h-[6%]"
        >
          <ContactSkyline stretch className="size-full" />
        </div>

        {/* Road (trapezoid clip + fading gradient) */}
        <div
          data-layer="road"
          className="absolute left-1/2 top-[41%] h-[12%] w-[90%] -translate-x-1/2 md:top-[46%] md:h-[14%] md:w-[46%]"
          style={{ clipPath: ROAD_SHAPE, background: ROAD_FILL }}
        />

        {/* Poles (fade out as they sink in the ground) */}
        {POLES.map((cls, i) => (
          <div
            key={i}
            data-layer={`pole-${i + 1}`}
            className={cn("absolute z-[3] w-[2.4%] -translate-x-1/2 md:w-[1.5%]", cls)}
            style={{
              background: "linear-gradient(90deg, #2b2f36, #6e747d 45%, #2b2f36)",
              maskImage: "linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)",
            }}
          />
        ))}

        {/* Billboard frames (placeholders – drop <Image> inside later) */}
        {FRAMES.map((f) => (
          <div
            key={f.layer}
            data-layer={f.layer}
            className={cn(
              "absolute aspect-[3/2] border-2 border-white/50 bg-[#0a1520] shadow-2xl",
              f.cls
            )}
          >
            <span className="absolute inset-0 grid place-items-center text-[10px] font-medium uppercase tracking-widest text-white/35">
              {f.label}
            </span>
          </div>
        ))}

        {/* Near skyline, bottom edge of the stage */}
        <div
          data-layer="skyline-near"
          className="absolute inset-x-0 bottom-0 z-[5] h-[5%] text-[#1a4468] md:h-[9%]"
        >
          <ContactSkyline stretch className="size-full" />
        </div>

        {/* Big billboard with rail */}
        <div
          data-layer="billboard-main"
          className="absolute left-[6%] top-[56%] z-10 w-[88%] md:left-auto md:right-[5%] md:top-[66%] md:w-[52%]"
        >
          <div className="absolute -top-3 left-[6%] right-[6%] h-2 rounded-sm bg-linear-to-b from-[#444a53] to-[#15181c] md:-top-5 md:h-3" />
          <div className="absolute -top-2 left-[22%] h-2 w-px bg-[#444a53] md:-top-3 md:h-3" />
          <div className="absolute -top-2 right-[22%] h-2 w-px bg-[#444a53] md:-top-3 md:h-3" />
          <div className="relative aspect-video border-4 border-[#1b1f25] bg-black shadow-2xl">
            <span className="absolute inset-0 grid place-items-center text-[10px] font-medium uppercase tracking-widest text-white/35">
              Main billboard
            </span>
          </div>
        </div>

        {/* TEXT: main heading */}
        <div className="absolute inset-x-0 top-[11%] z-30 px-5 text-center md:top-[8%]">
          <h1 className="text-4xl font-extrabold uppercase leading-[1.05] md:text-[clamp(3rem,5vw,4.5rem)]">
            Lorem ipsum
            <br />
            dolor sit
          </h1>
        </div>

        {/* TEXT: blue heading block */}
        <div className="absolute left-[7%] top-[79%] z-30 w-[86%] md:left-[6%] md:top-[66%] md:w-[34%]">
          <h2 className="[text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] text-3xl font-extrabold uppercase leading-none text-primary-100 md:text-[clamp(1.75rem,3.4vw,3.25rem)]">
            Lorem ipsum
            <span className="block text-white">dolor sit</span>
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-white/70 md:mt-4 md:text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>
    </section>
  )
}
