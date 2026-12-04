import { Container } from "@/components/container"
import { SectionTag } from "@/components/home/section-tag"
import { LocationList } from "@/components/products/location-list"

const INTRO =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit."

export function ProductsList() {
  return (
    <section className="bg-secondary bg-radial-[130%_420px_at_0%_0%] from-[#1a6a9a] to-transparent py-12 text-white md:py-20">
      <Container>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-12">
          <div>
            <SectionTag>Lorem ipsum</SectionTag>
            <h2 className="mt-3 text-3xl [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] font-extrabold uppercase md:text-[clamp(3rem,6vw,5rem)] md:leading-none">
              Lorem ipsum?
            </h2>
          </div>
          <p className="text-[0.65rem] font-medium uppercase leading-relaxed md:max-w-[16rem] md:text-right">{INTRO}</p>
        </div>
        <LocationList />
      </Container>
    </section>
  )
}
