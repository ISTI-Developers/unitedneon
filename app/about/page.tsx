import { AboutCampaigns } from "@/components/about/about-campaigns"
import { AboutClients } from "@/components/about/about-clients"
import { AboutHero } from "@/components/about/about-hero"

// SiteHeader lives in layout.tsx, so it is not repeated here.
export default function About() {
  return (
    <main>
      <AboutHero />
      <AboutClients />
      <AboutCampaigns />
    </main>
  )
}
