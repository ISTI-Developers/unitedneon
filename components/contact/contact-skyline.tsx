// Contact page city silhouette (placeholder drawing), swap for own asset later
const BUILDINGS: [x: number, w: number, h: number][] = [
  [0, 50, 90], [50, 60, 50], [110, 70, 150], [180, 45, 80], [225, 70, 190],
  [295, 40, 110], [335, 55, 70], [390, 60, 160], [450, 50, 100], [500, 70, 60],
  [570, 55, 130], [625, 45, 90], [670, 60, 200], [730, 50, 110], [780, 70, 150],
  [850, 55, 80], [905, 45, 120], [950, 50, 70],
]

export function ContactSkyline({ className, stretch }: { className?: string, stretch?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 300"
      preserveAspectRatio={stretch ? "none" : "xMidYMax slice"}
      className={className}
      fill="currentColor"
    >
      {BUILDINGS.map(([x, w, h]) => (
        <rect key={x} x={x} y={300 - h} width={w} height={h} />
      ))}
      {/* a slanted tower, a spire and a pointed roof, like the frame */}
      <polygon points="120,300 120,110 190,40 250,90 250,300" />
      <polygon points="470,300 470,120 500,120 500,60 508,60 508,20 512,20 512,60 520,60 520,120 550,120 550,300" />
      <polygon points="700,300 700,100 740,100 760,30 780,100 810,100 810,300" />
    </svg>
  )
}
