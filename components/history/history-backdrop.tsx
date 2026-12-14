const SKY = "linear-gradient(to right, #b3b3b3 0, #b3b3b3 219vw, var(--primary) 296vw, var(--primary) 100%)"
const SKYLINE_FILL = "linear-gradient(to right, #4b4b4b 0, #4b4b4b 219vw, #0a6aa8 296vw, #0a6aa8 100%)"

const SKYLINE_PATH =
  "M0 200V120H40V90H80V130H110V70L125 40L140 70V110H190V60H235V100H270V140H320V80H350V30H356V80H400V120H450V95Q485 55 520 95V130H560V70H610V110H650V150H700V90H745V50L760 20L775 50V100H830V130H880V75H925V115H960V60H1010V105H1050V140H1100V85H1140V120H1200V200Z"
const SKYLINE_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='200' viewBox='0 0 1200 200'><path d='${SKYLINE_PATH}'/></svg>`
)}")`

const SCENE_FADE_FROM = 70
const SCENE_FADE_TO = 100
const SCENE_FADE = `linear-gradient(to right, transparent ${SCENE_FADE_FROM}vw, black ${SCENE_FADE_TO}vw)`

export function HistoryBackdrop() {
  return (
    <div aria-hidden="true" style={{ left: 0 }} className="absolute inset-y-0 right-0 z-0">
      {/* sky */}
      <div className="absolute inset-0" style={{ background: SKY }} />

      {/* buildings + road: wrapped together so they can fade in */}
      <div className="absolute inset-0" style={{ maskImage: SCENE_FADE, WebkitMaskImage: SCENE_FADE }}>
        {/* skyline: the gradient is the fill, the repeating SVG is the cut-out */}
        <div
          className="absolute inset-x-0 bottom-[22%] h-[22%] md:h-[26%]"
          style={{
            background: SKYLINE_FILL,
            maskImage: SKYLINE_MASK,
            WebkitMaskImage: SKYLINE_MASK,
            maskRepeat: "repeat-x",
            WebkitMaskRepeat: "repeat-x",
            maskSize: "auto 100%",
            WebkitMaskSize: "auto 100%",
            maskPosition: "bottom",
            WebkitMaskPosition: "bottom",
          }}
        />

        {/* road */}
        <div className="absolute inset-x-0 bottom-0 h-[22%] bg-[#2b2b2b]">
          <div className="absolute inset-x-0 top-0 h-[9%] bg-[#3b3b3b]" />
          <div
            className="absolute inset-x-0 top-[40%] h-[3px] md:h-1"
            style={{ backgroundImage: "repeating-linear-gradient(to right, #fff 0 55px, transparent 56px 120px)" }}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-[#1f1f1f]" />
        </div>
      </div>
    </div>
  )
}