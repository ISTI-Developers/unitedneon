import Link from "next/link"

import { Container } from "@/components/container"
import { CategoryTabs } from "@/components/products/category-tabs"
import { MapPlaceholder } from "@/components/products/map-placeholder"
import { Button } from "@/components/ui/button"

// placeholder pins, in % of the map card
const MARKERS = [
  { x: 58, y: 38 },
  { x: 28, y: 62 },
  { x: 82, y: 74 },
]

// Blue diagonal band. Map card first in the code so it sits on top on
export function ProductsCta() {
  return (
    <section className="bg-linear-110 from-primary-100 to-primary shadow-[inset_0_12px_16px_-10px_rgba(0,0,0,0.4)] py-12 text-white md:py-20">
      <Container className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <MapPlaceholder grid markers={MARKERS} className="aspect-[4/3] md:order-2 md:aspect-[16/10]">
          <CategoryTabs className="absolute inset-x-3 top-3 z-10" />
        </MapPlaceholder>

        <div className="md:order-1">
          <h2 className="text-4xl [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] font-extrabold uppercase leading-none md:text-[clamp(3rem,5vw,4.5rem)]">
            Lorem ipsum
            <br />
            dolor sit
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed md:mt-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
          </p>
          <Button asChild variant="pill-solid" size="pill" className="mt-6 shadow-md shadow-black/20">
            <Link href="/site-board">Visit site board</Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
