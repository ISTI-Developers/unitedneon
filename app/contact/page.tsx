import { ContactHero } from "@/components/contact/contact-hero"
import { InquiryForm } from "@/components/contact/inquiry-form"

// web: split screen (dark hero | white form), the form side scrolls by itself | mobile: hero on top, form below
export default function ContactPage() {
  return (
    <main className="grid h-dvh grid-rows-[auto_minmax(0,1fr)] overflow-hidden md:grid-cols-2 md:grid-rows-[minmax(0,1fr)] md:overflow-visible">
      <ContactHero />
      <section className="flex min-h-0 flex-col overflow-y-auto bg-white pt-[clamp(0.5rem,1.6dvh,1rem)] md:h-dvh md:overflow-y-auto md:pt-[calc(var(--header-h)+1.5rem)]">
        <InquiryForm />
      </section>
    </main>
  )
}
