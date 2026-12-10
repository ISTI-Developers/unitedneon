import Link from "next/link"

import { Container } from "@/components/container"
import { Button } from "@/components/ui/button"

export function Cta() {
  return (
    <section className="bg-linear-110 from-primary-100 to-primary shadow-[inset_0_12px_16px_-10px_rgba(0,0,0,0.4)] py-20 text-center text-primary-foreground md:py-28">
      <Container>
        <h2 className="mx-auto max-w-4xl text-4xl [text-shadow:2px_3px_1px_rgba(0,0,0,0.20)] font-extrabold uppercase leading-tight md:text-[clamp(3rem,6vw,5.5rem)]">
          Lorem ipsum
          <br />
          dolor sit
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-white/90 md:mt-6 md:text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
        </p>
        <Button asChild variant="pill-solid" size="pill-lg" className="mt-8 shadow-md shadow-black/20">
          <Link href="/contact">Contact us</Link>
        </Button>
      </Container>
    </section>
  )
}
