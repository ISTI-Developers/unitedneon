import { ContactSkyline } from "@/components/contact/contact-skyline"

// left side (top on mobile): big heading, intro text, city silhouette
export function ContactHero() {
  return (
    <section className="relative flex min-h-[clamp(10rem,30dvh,20rem)] flex-col overflow-hidden bg-linear-to-b from-[#12709f] via-[#1b4a6e] to-secondary pt-[calc(var(--header-h)+1.5rem)] text-primary-100 md:min-h-0 md:pt-[calc(var(--header-h)+3rem)]">
      <div className="relative z-10 px-5 pb-5 md:px-10 md:pb-0 lg:px-16">
        <h1 className="text-4xl font-extrabold uppercase leading-none [text-shadow:2px_3px_1px_rgba(0,0,0,0.25)] md:text-[clamp(4rem,8vw,5.5rem)]">
          Lorem <br className="hidden md:block" />
          ipsum
        </h1>
        <p className="mt-4 max-w-md [@media(max-height:700px)_and_(max-width:767px)]:hidden text-[0.65rem] font-semibold uppercase leading-relaxed md:mt-8 md:text-base">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <ContactSkyline className="absolute inset-x-0 bottom-0 h-36 w-full text-[#0d2a45]/70 md:h-[48%]" />
    </section>
  )
}
