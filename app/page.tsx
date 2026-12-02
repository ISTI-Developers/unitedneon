import { SiteHeader } from "@/components/site-header"

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative bg-secondary pb-16 pt-28 text-secondary-foreground md:pb-28 md:pt-40">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h1 className="mx-auto max-w-3xl text-center text-4xl font-extrabold uppercase leading-tight md:text-6xl">
              Lorem ipsum dolor sit
            </h1>
            {/* billboard image */}
            <div className="mt-10 aspect-[16/9] rounded-xl bg-white/10 md:mt-16" />

            <div className="mt-10 max-w-md">
              <h2 className="text-2xl font-bold uppercase text-primary md:text-3xl">
                Lorem ipsum dolor sit
              </h2>
              <p className="mt-3 text-sm text-white/70">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
        </section>

        {/* MARQUEE STRIP (animation pass later) */}
        <div className="overflow-hidden whitespace-nowrap bg-primary py-2 text-sm font-semibold uppercase tracking-wide text-primary-foreground">
          Billboards · LED · Special Executions · Billboards · LED · Special Executions
        </div>

        {/* STATS */}
        <section className="bg-secondary py-16 text-secondary-foreground md:py-24">
          <div className="mx-auto max-w-7xl px-5 text-center md:px-8">
            <h2 className="text-3xl font-extrabold uppercase md:text-5xl">Lorem ipsum?</h2>
            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-lg border border-white/20 p-4 last:col-span-2 last:justify-self-center md:last:col-span-1 md:last:justify-self-auto"
                >
                  <p className="text-3xl font-bold">00</p>
                  <p className="mt-1 text-xs uppercase text-white/60">Lorem ipsum dolor</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED WORK */}
        <section className="bg-background py-16 text-secondary md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-extrabold uppercase md:text-4xl">Lorem ipsum</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <article key={n}>
                  <div className="aspect-[3/4] rounded-lg bg-secondary/10" />
                  <h3 className="mt-3 text-sm font-semibold uppercase">Lorem ipsum</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* NUMBERED STEPS */}
        <section className="bg-secondary py-16 text-secondary-foreground md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl font-extrabold uppercase md:text-4xl">Lorem ipsum?</h2>
            <ol className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
              {["01", "02", "03", "04"].map((n) => (
                <li key={n}>
                  <span className="text-3xl font-bold text-primary">{n}</span>
                  <p className="mt-2 text-xs uppercase text-white/70">Lorem ipsum dolor</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-b from-primary-100 to-primary py-20 text-center text-primary-foreground md:py-28">
          <h2 className="mx-auto max-w-2xl px-5 text-3xl font-extrabold uppercase md:text-5xl">
            Lorem ipsum dolor sit
          </h2>
        </section>
      </main>
    </>
  )
}