import { Container } from "@/components/container"

const STATS = [
  { value: "00", label: "Lorem ipsum dolor" },
  { value: "00", label: "Lorem ipsum dolor" },
  { value: "00", label: "Lorem ipsum dolor" },
]

export function Stats() {
  return (
    <section className="bg-secondary bg-radial-[85%_250px_at_0%_0%] from-[#1a6a9a] to-transparent pt-14 text-secondary-foreground md:pt-24">
      <Container className="text-center">
        {/* white text + cyan offset copy underneath (text-shadow with no blur) */}
        <h2 className="text-4xl font-extrabold uppercase leading-none [text-shadow:0.045em_0.05em_0_var(--primary-100)] md:text-[clamp(4rem,8vw,7.5rem)]">
          Lorem ipsum?
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-xs leading-relaxed text-white/70 md:mt-8 md:text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.
        </p>

        {/* mobile: 2 + 1 centred · web: 3 in a row */}
        <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-3 md:gap-6">
          {STATS.map((s, i) => (
            <li
              key={i}
              className="rounded-xl border border-primary/50 bg-white/5 px-4 py-6 last:col-span-2 last:mx-auto last:w-[calc(50%-0.375rem)] md:py-10 md:last:col-span-1 md:last:mx-0 md:last:w-auto"
            >
              <p className="text-4xl font-extrabold md:text-6xl">{s.value}</p>
              <p className="mt-2 text-[0.6rem] uppercase tracking-wider text-white/70 md:text-xs">
                {s.label}
              </p>
            </li>
          ))}
        </ul>
      </Container>

      {/* color transition into the next section */}
      <div className="mt-14 h-10 bg-linear-to-b from-secondary via-primary to-white md:mt-24 md:h-20" />
    </section>
  )
}
