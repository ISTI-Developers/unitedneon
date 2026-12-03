import { Cta } from "@/components/home/cta"
import { FeaturedProducts } from "@/components/home/featured-products"
import { Hero } from "@/components/home/hero"
import { HowItWorks } from "@/components/home/how-it-works"
import { MarqueeStrip } from "@/components/home/marquee-strip"
import { Stats } from "@/components/home/stats"

export default function Home() {
  return (
    <main>
      <Hero />
      <MarqueeStrip />
      <Stats />
      <FeaturedProducts />
      <HowItWorks />
      <Cta />
    </main>
  )
}