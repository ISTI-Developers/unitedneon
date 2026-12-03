import Link from "next/link"

import { Container } from "@/components/container"
import { SectionTag } from "@/components/home/section-tag"
import { Button } from "@/components/ui/button"

const PRODUCTS = [
  { n: "01", title: "Lorem ipsum", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { n: "02", title: "Lorem ipsum", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { n: "03", title: "Lorem ipsum", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
]

export function FeaturedProducts() {
  return (
    <section className="relative -mt-px bg-white py-12 text-secondary md:py-20">
      <Container>
        <SectionTag>Lorem ipsum</SectionTag>
        <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
          <h2 className="text-3xl font-extrabold uppercase md:text-5xl">Lorem ipsum</h2>
          <span className="h-px w-full bg-secondary/30 md:flex-1" />
        </div>

        {/* mobile: 2 + 1 centred | web: 3 in a row */}
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-12 md:grid-cols-3 md:gap-8">
          {PRODUCTS.map((p) => (
            <li
              key={p.n}
              className="last:col-span-2 last:mx-auto last:w-[calc(50%-0.5rem)] md:last:col-span-1 md:last:mx-0 md:last:w-auto"
            >
              {/* swap for <Image fill className="object-cover" /> */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-secondary/10" />
              <div className="mt-3 flex items-baseline justify-between">
                <h3 className="text-xs font-bold uppercase md:text-sm">{p.title}</h3>
                <span className="text-xs font-semibold text-primary">{p.n}</span>
              </div>
              <p className="mt-1 text-[0.65rem] leading-relaxed text-secondary/70 md:text-xs">
                {p.desc}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center md:mt-14">
          <Button asChild variant="pill-outline" size="pill">
            <Link href="/products">View all products</Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
