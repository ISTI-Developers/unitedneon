import { Container } from "@/components/container"
import { cn } from "@/lib/utils"

// replace with the real campaigns. img: "/campaign-1.jpg" once you have the photos
const CAMPAIGNS = [
  { id: 1, name: "Campaign name", client: "Client", format: "Format", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", img: undefined as string | undefined },
  { id: 2, name: "Campaign name", client: "Client", format: "Format", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", img: undefined as string | undefined },
  { id: 3, name: "Campaign name", client: "Client", format: "Format", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", img: undefined as string | undefined },
]

// dark band: Web alternates photo left / photo right; mobile stacks them
export function AboutCampaigns() {
  return (
    <section className="bg-linear-to-b from-secondary to-[#1d4f70] py-12 text-white md:py-20">
      <Container>
        <h2 className="text-3xl font-extrabold uppercase [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] md:text-[clamp(3rem,5vw,4.5rem)]">
          Lorem ipsum
        </h2>

        <ul className="mt-6 border-t border-primary-100/60 md:mt-8">
          {CAMPAIGNS.map((c, i) => {
            const flip = i % 2 === 1                                              // every second row: photo on the right (web)
            return (
              <li
                key={c.id}
                className="grid gap-4 border-b border-primary-100/60 py-6 last:border-b-0 md:grid-cols-[22rem_1fr] md:items-center md:gap-10 md:py-8 lg:grid-cols-[26rem_1fr]"
              >
                {/* photo: swap for <Image fill className="object-cover" /> */}
                <div
                  className={cn(
                    "relative aspect-[16/10] overflow-hidden rounded-md bg-white/10",
                    flip && "md:order-2"
                  )}
                />

                <div className={cn("flex flex-col items-start", flip && "md:order-1 md:items-end md:text-right")}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1 text-sm font-semibold text-white md:gap-2.5 md:px-5 md:py-1.5 md:text-lg">
                    {c.client}
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-secondary md:size-2" />
                    {c.format}
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold uppercase leading-none md:text-[clamp(2rem,3.5vw,3rem)]">
                    {c.name}
                  </h3>
                  <p className="mt-2 max-w-xs text-[0.6rem] font-medium uppercase leading-relaxed text-white/80 md:text-xs">
                    {c.desc}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
