import { SiteHeader } from "@/components/site-header"

export default function Products() {
  return (
    <>
      <main>
        <section className="relative bg-primary-100 pb-16 pt-28 text-secondary-foreground md:pb-28 md:pt-40">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h1 className="mx-auto max-w-3xl text-center text-4xl font-extrabold uppercase leading-tight md:text-6xl">
              Lorem Ipsum 
            </h1>
            
            {/* billboard image */}
            <div className="mt-10 aspect-[16/9] rounded-xl bg-white/10 md:mt-16" />

            <div className="mt-10 max-w-md">
              <h2 className="text-2xl font-bold uppercase text-primary md:text-3xl">
                Lorem ipsum dolor sit
              </h2>
              <p className="mt-3 text-sm text-white/70">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
        </section>

        
      </main>
    </>
  )
}