import { ImageSquareIcon } from "@phosphor-icons/react/dist/ssr"
 
import { Container } from "@/components/container"

// mobile: one swipeable row (scroll-snap) | Web: 5-column grid | 10 logo slots
const SLOTS = Array.from({ length: 10 }, (_, i) => i)

// white band with soft circles behind a centered heading + a logo grid (swipeable row on mobile).
export function AboutClients() {
  return (
    <section className="relative overflow-hidden bg-white py-25 pb-25 text-secondary md:py-25 md:pb-32">
      {/* decorative circles */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-10 -top-6 size-36 rounded-full bg-primary-100/25 md:-left-16 md:-top-10 md:size-72" />
      <div aria-hidden="true" className="pointer-events-none absolute left-30 top-8 size-4 rounded-full bg-primary-100/35 md:left-[22rem] md:top-16 md:size-8" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-4 size-40 rounded-full bg-primary-100/25 md:-right-20 md:bottom-auto md:top-24 md:size-72" />

      <Container className="relative">
        <h2 className="text-center text-3xl font-extrabold uppercase [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] md:text-[clamp(3rem,5vw,4.5rem)]">
          Lorem ipsum
        </h2>

        {/* mobile: 3 col 2 rows */}
        <ul className="mx-auto mt-8 grid max-w-4xl snap-x snap-mandatory auto-cols-[calc(100%/3)] grid-flow-col grid-rows-1 gap-y-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-14 md:auto-cols-auto md:grid-flow-row md:grid-cols-5 md:grid-rows-none md:gap-y-12 md:overflow-visible">
          {SLOTS.map((i) => (
            <li
              key={i}
              className="grid snap-start place-items-center"
            >
              {/* placeholder: swap for the client logo <Image /> */}
              <ImageSquareIcon weight="fill" className="size-10 text-primary md:size-14" aria-label="Client logo" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}