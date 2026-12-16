import Link from "next/link"
import Image from "next/image"
import { MapPinIcon } from "@phosphor-icons/react/ssr"

import { Container } from "@/components/container"
import { CardCarousel } from "@/components/home/card-carousel"
import { SectionTag } from "@/components/home/section-tag"
import { Button } from "@/components/ui/button"

const PRODUCTS = [
  {
    n: "01",
    title: "Lorem ipsum",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    img: "/PROD1.jpg",
    tags: ["Billboard", "Highway", "Prime location"],
    place: "[City/Region]",
  },
  {
    n: "02",
    title: "Lorem ipsum",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    img: "/PROD2.jpg",
    tags: ["Billboard", "Highway", "Prime location"],
    place: "[City/Region]",
  },
  {
    n: "03",
    title: "Lorem ipsum",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    img: "/PROD3.jpg",
    tags: ["Billboard", "Highway", "Prime location"],
    place: "[City/Region]",
  },
]

type Product = (typeof PRODUCTS)[number]

// web card
function ProductCard({ p }: { p: Product }) {
  return (
    <article>
      {/* product image*/}
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-secondary/10">
        <Image
          src={p.img}
          alt={p.title}
          fill sizes="100vw"
          unoptimized
          className="object-cover
            object-[50%_50%] scale-145 origin-[70%_25%]
            md:object-[50%_50%] md:scale-130 md:origin-[70%_10%]"
        />
      </div>

      {/* title + number */}
      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="text-base font-bold uppercase md:text-xl">{p.title}</h3>
        <span className="text-base font-semibold text-primary md:text-xl">{p.n}</span>
      </div>

      {/* description */}
      <p className="mt-1 text-[0.65rem] leading-relaxed text-secondary/70 md:text-sm">
        {p.desc}
      </p>
    </article>
  )
}

// mobile card
// MOBILE card: used by the carousel
function ProductCardMobile({ p }: { p: Product }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-sm border border-secondary/10 bg-white shadow-[0_3px_12px_rgba(0,0,0,0.12)]">
      {/* product image: same crop settings as your original */}
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary/10">
        <Image
          src={p.img}
          alt={p.title}
          fill sizes="100vw"
          unoptimized
          className="object-cover
            object-[50%_50%] scale-145 origin-[70%_25%]
            md:object-[50%_50%] md:scale-130 md:origin-[70%_10%]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase leading-snug tracking-wide text-secondary/55">
          {p.tags.join(" • ")}
        </p>
        <h3 className="mt-3 text-xl font-bold">{p.title}</h3>

        <div aria-hidden="true" className="mt-3 flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-secondary" />
          <span className="h-px flex-1 bg-linear-to-r from-secondary/50 to-transparent" />
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-secondary/70">{p.desc}</p>

        <p className="mt-3 flex items-center gap-2 text-sm text-secondary/70">
          <MapPinIcon size={22} weight="light" className="shrink-0" />
          {p.place}
        </p>
      </div>
    </article>
  )
}

export function FeaturedProducts() {
  return (
    <section className="relative -mt-px overflow-hidden bg-white py-12 text-secondary md:py-20">
      <Container>
        <SectionTag>Lorem ipsum</SectionTag>
        <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
          <h2 className="text-3xl [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] font-extrabold uppercase md:text-5xl">Lorem ipsum</h2>
          <span className="h-px w-full bg-secondary/30 md:flex-1" />
        </div>
      </Container>

      {/* mobile: cards side by side */}
      <CardCarousel label="Featured products" className="mt-6 md:hidden">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.n} p={p} />
        ))}
      </CardCarousel>

      {/* web: 3 in a row */}
      <Container className="hidden md:block">
        <ul className="mt-12 grid grid-cols-3 gap-8">
          {PRODUCTS.map((p) => (
            <li key={p.n}>
              <ProductCard p={p} />
            </li>
          ))}
        </ul>
      </Container>

      <Container>
        <div className="mt-10 text-center md:mt-14">
          <Button asChild variant="pill-outline" size="pill">
            <Link href="/products">View all products</Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}