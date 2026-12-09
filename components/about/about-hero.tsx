import Image from "next/image"
import { Container } from "@/components/container"

// white strip for the header, then the blue band
export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-linear-135 from-primary-100 to-primary text-secondary">
      {/* photo + fade */}
      <div
        aria-hidden="true"
        className="relative h-44 w-full [mask-image:linear-gradient(to_bottom,black_45%,transparent)] md:absolute md:right-0 md:top-0 md:h-[28rem] md:w-[58%] md:[mask-image:linear-gradient(to_right,transparent,black_45%),linear-gradient(to_bottom,black_55%,transparent)] md:[mask-composite:intersect] md:[-webkit-mask-composite:source-in]"
      >
        <Image
          src="/IMG_HS3.jpg"
          alt=""
          fill
          sizes="100vw"
          unoptimized
          className="-z-30 object-cover"
        />
      </div>

      {/* web: darker blue that grows toward the bottom so the white text reads */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-3/5 bg-linear-to-b from-transparent to-[#0a6aa3] md:block"
      />

      <Container className="relative pb-8 md:pb-20">
        <h1 className="-mt-4 text-4xl font-extrabold uppercase leading-none [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] md:mt-0 md:pt-30 md:text-[clamp(4rem,9vw,8rem)]">
          Lorem <br className="hidden md:block" />
          ipsum
        </h1>

        {/* dark banner with outlined text | mr-[calc(50%-50vw)] pulls its right side to the screen edge; the left keeps the margin */}
        <div className="mr-[calc(50%-50vw)] mt-6 rounded-l-xl bg-secondary px-4 py-4 text-center shadow-lg md:mt-24 md:py-5">
          <p className="text-3xl font-bold uppercase leading-none text-primary-100 [-webkit-text-stroke:0.5px_var(--primary-100)] [filter:drop-shadow(0_0_2px_rgba(40,191,241,0.55))] md:text-[clamp(3rem,6vw,5.5rem)] md:[-webkit-text-stroke:2px_var(--primary-100)]">
            Lorem ipsum
          </p>
        </div>

        {/* two text columns */}
        <div className="mt-6 grid grid-cols-2 gap-4 text-[0.6rem] font-semibold uppercase leading-relaxed text-white md:mt-12 md:gap-16 md:px-12 md:text-sm">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </Container>
    </section>
  )
}
