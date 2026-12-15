import Link from "next/link"
import Image from "next/image"

import { Container } from "@/components/container"
import { SectionTag } from "@/components/home/section-tag"
import { Button } from "@/components/ui/button"

const PRODUCTS = [
  { n: "01", title: "Lorem ipsum", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", img: "/PROD1.jpg" },
  { n: "02", title: "Lorem ipsum", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", img: "/PROD2.jpg" },
  { n: "03", title: "Lorem ipsum", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", img: "/PROD3.jpg" },
]
 
export function FeaturedProducts() { 
  return (
    <section className="relative -mt-px bg-white py-12 text-secondary md:py-20">
      <Container>
        <SectionTag>Lorem ipsum</SectionTag>
        <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
          <h2 className="text-3xl [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] font-extrabold uppercase md:text-5xl">Lorem ipsum</h2>
          <span className="h-px w-full bg-secondary/30 md:flex-1" />
        </div>

        {/* mobile: 2 + 1 centred | web: 3 in a row */}
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-12 md:grid-cols-3 md:gap-8">
          {PRODUCTS.map((p) => (
            <li
              key={p.n}
              className="last:col-span-2 last:mx-auto last:w-[calc(50%-0.5rem)] md:last:col-span-1 md:last:mx-0 md:last:w-auto"
            >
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
