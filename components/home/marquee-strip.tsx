const ITEMS = ["Billboards", "LED", "Special Executions"]

// Two identical rows side by side: later, animate the track by -50% and loop (GSAP).
function Row() {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden="true">
      {[...ITEMS, ...ITEMS].map((item, i) => (
        <li key={i} className="flex items-center">
          <span className="px-2 md:px-6">{item}</span>
          <span aria-hidden className="size-2 rounded-full bg-white md:size-3.5" />
        </li>
      ))}
    </ul>
  )
}

export function MarqueeStrip() {
  return (
    <div className="overflow-hidden bg-primary-100 py-2 text-medium font-extrabold uppercase tracking-wide text-secondary md:py-3 md:text-2xl">
      <p className="sr-only">Billboards, LED, Special Executions</p>
      <div data-marquee-track className="flex w-max whitespace-nowrap">
        <Row />
        <Row />
      </div>
    </div>
  )
}
