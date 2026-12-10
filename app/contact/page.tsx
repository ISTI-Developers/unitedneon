import { ContactHero } from "@/components/contact/contact-hero"
import { InquiryForm } from "@/components/contact/inquiry-form"

// web: split screen (dark hero | white form), the form side scrolls by itself | mobile: hero on top, form below
export default function ContactPage() {
  return (
    <main className="md:grid md:h-dvh md:grid-cols-2">
      <ContactHero />
      <section className="bg-white pt-8 md:h-dvh md:overflow-y-auto md:pt-[calc(var(--header-h)+1.5rem)]">
        <InquiryForm />
      </section>
    </main>
  )
}
