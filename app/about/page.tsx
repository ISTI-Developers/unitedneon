import { AboutCampaigns } from "@/components/about/about-campaigns"
import { AboutClients } from "@/components/about/about-clients"
import { AboutHero } from "@/components/about/about-hero"
import { HistoryTimeline } from "@/components/history/history-timeline"

// SiteHeader lives in layout.tsx, so it is not repeated here.
export default function About() {
  return (
    <main>
      <AboutHero />
      <HistoryTimeline />
      <AboutCampaigns />
      <AboutClients />
    </main>
  )
}