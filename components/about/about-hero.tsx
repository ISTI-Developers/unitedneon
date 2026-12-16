import Image from "next/image"
import { Container } from "@/components/container"

// mobile: everything in one screen | web: first screen = photo + title, then the banner and paragraphs follow as you scroll
export function AboutHero() {
  return (
    <section className="relative flex min-h-dvh flex-col overflow-hidden bg-linear-135 from-primary-100 to-primary text-secondary md:block md:min-h-0">
      {/* first screen (web) */}
      <div className="contents md:relative md:flex md:min-h-dvh md:flex-col">
        {/* photo + fade */}
        <div
          aria-hidden="true"
          className="relative min-h-[42dvh] w-full flex-1 [mask-image:linear-gradient(to_bottom,black_30%,transparent)] md:absolute md:right-0 md:top-0 md:h-full md:min-h-0 md:w-[62%] md:flex-none md:[mask-image:linear-gradient(to_right,transparent,black_30%),linear-gradient(to_bottom,black_75%,transparent)] md:[mask-composite:intersect] md:[-webkit-mask-composite:source-in]"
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

        <Container className="relative flex shrink-0 flex-col md:flex-1 md:shrink md:justify-center">
          <h1 className="-mt-16 text-5xl font-extrabold uppercase leading-none [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] md:mt-0 md:pt-20 md:text-[clamp(4rem,9vw,8rem)]">
            Lorem
            <br />
            ipsum
          </h1>
        </Container>
      </div>

      {/* web: darker blue that grows toward the bottom so the white text reads */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[60dvh] bg-linear-to-b from-transparent to-[#0a6aa3] md:block"
      />

      {/* mobile: ends in one flat blue so the history section can start from the exact same color */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-primary md:hidden"
      />

      {/* banner + paragraphs */}
      <Container className="relative shrink-0 pb-10 pt-9 md:pb-28 md:pt-10">
        {/* dark banner with outlined text */}
        <div className="mr-[calc(50%-50vw)] rounded-l-xl bg-secondary px-4 py-4 text-center shadow-lg md:py-5">
          <p className="text-3xl font-bold uppercase leading-none text-primary-100 [-webkit-text-stroke:0.5px_var(--primary-100)] [filter:drop-shadow(0_0_2px_rgba(40,191,241,0.55))] md:text-[clamp(3rem,6vw,5.5rem)] md:[-webkit-text-stroke:2px_var(--primary-100)]">
            Lorem ipsum
          </p>
        </div>

        {/* two text columns */}
        <div className="mt-10 flex flex-col gap-7 text-[0.6rem] font-semibold uppercase leading-relaxed text-white md:mt-16 md:gap-10 md:px-12 md:text-sm">
          <p className="max-w-[70%] md:max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="ml-auto max-w-[70%] text-right md:max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </Container>
    </section>
  )
}