import { Container } from "@/components/container"
import { CategoryTabs } from "@/components/products/category-tabs"
import { MapPlaceholder } from "@/components/products/map-placeholder"

// Light-blue band, heading + text on the left, map on the right
export function ProductsHero() {
  return (
    <section className="bg-linear-135 border-t-75 border-white from-primary-100 to-primary shadow-[inset_0_12px_16px_-10px_rgba(0,0,0,0.4)] pb-6 pt-10 text-secondary md:border-t-[91px] md:pb-8 md:pt-25">
      <Container>
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-20">
          <div>
            <h1 className="text-5xl font-extrabold uppercase leading-none [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] md:text-[clamp(3.5rem,7vw,6.5rem)]">
              Lorem
              <br />
              ipsum
            </h1>
            <p className="mt-4 max-w-sm text-[0.65rem] font-medium uppercase leading-relaxed md:mt-6 md:text-xs">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          {/* the map: swap the label inside for the real map later */}
          <MapPlaceholder className="aspect-[4/3] md:aspect-[16/9]" />
        </div>

        <CategoryTabs className="mt-6 md:mt-10" />
      </Container>
    </section>
  )
}
