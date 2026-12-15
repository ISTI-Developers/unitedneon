import Link from "next/link"
import Image from "next/image"

import { Container } from "@/components/container"
import { SectionTag } from "@/components/home/section-tag"
import { Button } from "@/components/ui/button"

const INTRO =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut."

const STEPS = [
  { n: "01", title: "Lorem ipsum dolor", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
  { n: "02", title: "Lorem ipsum dolor", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
  { n: "03", title: "Lorem ipsum dolor", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
  { n: "04", title: "Lorem ipsum dolor", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
]

export function HowItWorks() {
  return (
    <section className="relative isolate overflow-hidden border-t-[clamp(15px,1.8vw,24px)] border-primary bg-secondary py-12 text-white md:py-16">
      <Image
        src="/IMG_HS3.jpg"
        alt=""
        fill sizes="100vw" 
        unoptimized 
        className="-z-30 object-cover"
      />
      {/* blue tint */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-primary-100/40 mix-blend-multiply" />
      {/* navy dim */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-secondary/55" />

      {/* web: header at the top, cards pushed to the bottom */}
      <Container className="md:flex md:min-h-[44vw] md:flex-col md:justify-between">
        <div className="grid grid-cols-[1fr_auto] items-start gap-x-4 md:gap-x-12">
          <SectionTag className="justify-self-start">Lorem ipsum</SectionTag>

          <div className="flex flex-col items-end gap-4 md:row-span-2 md:max-w-xs md:text-right">
            {/* web: paragraph above the button (right) */}
            <p className="hidden text-xs leading-relaxed text-white/90 md:block">{INTRO}</p>
            <Button asChild variant="pill-outline-light" size="pill-sm">
              <Link href="/about">Learn more</Link>
            </Button>
          </div>

          <h2 className="col-span-2 mt-3 text-3xl [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] font-extrabold uppercase md:col-span-1 md:text-[clamp(3rem,6vw,5.5rem)] md:leading-none">
            Lorem ipsum?
          </h2>

          {/* mobile: paragraph under the heading */}
          <p className="col-span-2 mt-3 text-xs leading-relaxed text-white/90 md:hidden">{INTRO}</p>
        </div>

        {/* mobile: 2×2 | web: 4 in a row */}
        <ol className="mt-9 grid grid-cols-2 gap-3 md:mt-0 md:grid-cols-4 md:gap-4">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="rounded-xl border border-primary-100/70 bg-white/10 p-4 backdrop-blur-sm md:p-6"
            >
              <span className="text-4xl font-extrabold text-primary-100 md:text-6xl">{s.n}</span>
              <h3 className="mt-4 text-xs font-bold uppercase md:mt-8 md:text-sm">{s.title}</h3>
              <p className="mt-1 text-[0.65rem] leading-relaxed text-white/80 md:text-xs">{s.desc}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}