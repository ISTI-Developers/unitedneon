import { cn } from "@/lib/utils"

type Marker = { x: number; y: number } // % of the card

type Props = React.ComponentProps<"div"> & {
  grid?: boolean // faint grid lines (the map card in the bottom section)
  markers?: Marker[] // placeholder pins, in % of the card
}

// Stand-in for the real map. Keep this wrapper (size, border, rounded corners)
export function MapPlaceholder({ className, grid, markers, children, ...props }: Props) {
  return (
    <div
      data-slot="map"
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/40 bg-white/10 backdrop-blur-sm",
        className
      )}
      {...props}
    >
      {grid && (
        <div
          aria-hidden="true"
          className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:2.5rem_2.5rem]"
        />
      )}

      <span className="absolute inset-0 grid place-items-center text-[0.65rem] font-medium uppercase tracking-widest text-white/60">
        Map goes here
      </span>

      {markers?.map((m, i) => (
        <span
          key={i}
          data-marker
          className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary ring-2 ring-white/70"
          style={{ left: `${m.x}%`, top: `${m.y}%` }}
        />
      ))}

      {children}
    </div>
  )
}
